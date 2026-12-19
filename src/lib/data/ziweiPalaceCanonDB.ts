/**
 * Zi Wei Dou Shu 12-Palace Classical Canons & 14-Star Grounded Diversification DB
 * (紫微斗數十二宮原典心法 × 十四主星廟旺落陷四化典籍依據與多樣化敘事庫)
 *
 * Grounded in:
 * - 《紫微斗數全書・諸星問答論》
 * - 《太微賦》《骨髓賦》《斗數準繩》《斗數發微論》
 * - 中州派陸斌兆、王亭之《紫微斗數講義》宮位對宮與藏庫心法
 *
 * Provides deterministic, zero-randomness phrasing diversification across all 12 palaces
 * plus explicit classical citations and brightness/borrowed/SiHua modulation for every star.
 */

export interface ZiWeiPalaceCanonEntry {
  palaceName: string;
  classicalSource: string;
  classicalVerse: string;
  palacePrinciple: string;
  leadVariants: [string, string, string];
  steadyActions: [string, string, string];
  cautionActions: [string, string, string];
}

export interface ZiWeiStarClassicalBasis {
  starName: string;
  classicalSource: string;
  classicalVerse: string;
  brightNote: string;
  neutralNote: string;
  dimNote: string;
  mutagenNotes: {
    祿: string;
    權: string;
    科: string;
    忌: string;
  };
}

/** Pure deterministic FNV-1a 32-bit hash for reproducible phrasing selection */
export function deterministicSeedHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pickDeterministicVariant<T>(seed: string, variants: readonly T[]): T {
  const idx = deterministicSeedHash(seed) % variants.length;
  return variants[idx];
}

/** 12 Palaces Classical Canons (十二宮原典依據、對宮心法與三組確定性多樣化開頭／建議) */
export const ZIWEI_TWELVE_PALACE_CANONS: Record<string, ZiWeiPalaceCanonEntry> = {
  命宮: {
    palaceName: "命宮",
    classicalSource: "《紫微斗數全書・定十二宮職》",
    classicalVerse: "命宮為一身之主宰，吉凶禍福皆以此為樞紐，必合三方四正參詳。",
    palacePrinciple: "命宮統攝格局氣度與核心決策慣性，對照遷移宮見外在舞台，三合財官見一生施展之途。",
    leadVariants: [
      "從命宮的核心氣質與決策底盤來看：",
      "以本命主體的思維慣性與格局定調而論：",
      "觀你立身處世的原生本色與內在驅動力：",
    ],
    steadyActions: [
      "把重心鎖定在最能放大主星優勢的核心專業，長期累積個人品牌與話語權。",
      "順著本命氣場建立可複製的決策節奏，重質不重量更能走遠。",
      "以三方財官為施力點，讓自身天賦與市場剛需對齊，格局自能逐年展開。",
    ],
    cautionActions: [
      "關鍵選擇前先替自己留出冷靜緩衝與客觀參謀，避免在情緒高點拍板定案。",
      "遇逆風時先守核心基本盤、縮減分散戰線，待運限轉吉再集中火力突破。",
      "將壓力轉化為結構化復盤習慣，借外部良師益友校準盲點最省力。",
    ],
  },
  兄弟宮: {
    palaceName: "兄弟宮",
    classicalSource: "中州派《紫微斗數講義・兄弟宮論》",
    classicalVerse: "兄弟不僅論手足情誼，亦為財帛之田宅，主平輩助力與現金存量之厚薄。",
    palacePrinciple: "兄友線主平輩協作與資源流動；中州派尤重兄弟宮作為「流動現金庫」與合夥人誠信指標。",
    leadVariants: [
      "就手足平輩互動與手邊流動資金池來看：",
      "觀兄弟宮所映照的同儕協力與現金儲備結構：",
      "從平輩夥伴緣分與日常週轉底氣切入：",
    ],
    steadyActions: [
      "善待能交心的平輩戰友並定期儲備流動預備金，危機時刻最顯厚實底氣。",
      "與同輩合作先明定分工與分潤比例，把人情溫度轉成可長可久的信任資產。",
      "維持健康現金水位與平輩資訊圈，關鍵資源往往來自熟悉的同代夥伴。",
    ],
    cautionActions: [
      "平輩間金錢借貸、聯名作保務必公私分明，把規則寫在前面反而最能護住情誼。",
      "手邊流動資金宜設獨立防線，避免因講義氣或人情壓力造成無預期週轉吃緊。",
      "篩選價值觀同頻的合作夥伴，減少消耗型社交即可守住心力與現金流。",
    ],
  },
  夫妻宮: {
    palaceName: "夫妻宮",
    classicalSource: "《紫微斗數全書・論夫妻宮》",
    classicalVerse: "夫妻為官祿之對宮，內主伴侶契合與情感模式，外映事業合夥與中年外緣。",
    palacePrinciple: "夫官線一體兩面：夫妻宮既反映親密依附與擇偶偏好，亦牽動事業外部合作與公關磁場。",
    leadVariants: [
      "在感情相處節奏與伴侶互動模式上：",
      "觀夫妻宮所揭示的親密需求與長期伴侶圖像：",
      "從親密關係的默契根基與雙向互動來看：",
    ],
    steadyActions: [
      "把彼此重視的生活儀式感與共同願景落進日常，默契會隨時間愈陳愈香。",
      "在尊重獨立空間的前提下保持坦誠對話，讓伴侶成為彼此最穩的後盾。",
      "善用夫官線互補能量，把良好家庭節奏轉化為事業長跑的穩定支點。",
    ],
    cautionActions: [
      "遇意見分歧先對焦共同目標、避開情緒化貼標籤，給彼此冷靜消化時間最有效。",
      "重要財務與家庭決策宜提前透明對齊，莫讓小誤解在沉默中累積成心結。",
      "留意把工作高壓留在門外，以具體傾聽替代說教或猜測能化解多數張力。",
    ],
  },
  子女宮: {
    palaceName: "子女宮",
    classicalSource: "《斗數準繩・子女田宅篇》",
    classicalVerse: "子女為田宅之對宮，主子嗣晚輩、門生部屬，亦主合夥投資與創意產出之門戶。",
    palacePrinciple: "子田線關乎家宅傳承與對外延伸：現代實務兼看教養風格、帶徒能力、作品孵化與股東合夥。",
    leadVariants: [
      "就晚輩教養、帶徒傳承與外部合夥投資而言：",
      "從子女宮映照的創意作品孵化與下屬互動來看：",
      "觀你對晚輩的引導風格與合夥資源延伸力：",
    ],
    steadyActions: [
      "將累積的方法論系統化整理，無論教養晚輩、帶團隊或打造原創作品皆能開枝散葉。",
      "外部合作鎖定互補型夥伴與清晰交付里程碑，讓創意穩定轉化為長期收益。",
      "以啟發與授權並行帶人，容易培養出能獨當一面的得力門生或核心戰友。",
    ],
    cautionActions: [
      "與晚輩互動多留自主探索空間，減少過度干預反而能拉近彼此信任距離。",
      "涉及外部合夥出資務必先簽妥權責與退場條款，寧可前期慢審也別倉促入局。",
      "聚焦最具變現潛力的主力作品或專案，避免同時多線開張而稀釋心力。",
    ],
  },
  財帛宮: {
    palaceName: "財帛宮",
    classicalSource: "《太微賦・財祿篇》",
    classicalVerse: "財為養命之源，必與福德對照、與命官三合，方知來財之道與聚散之機。",
    palacePrinciple: "財帛宮專論「賺錢方式與現金進出節奏」，須對照福德宮觀其隱性財源與消費心性。",
    leadVariants: [
      "談到賺錢路徑、現金流節奏與理財習慣：",
      "從財帛宮呈現的生財模式與資源配置來看：",
      "觀你創造收入的核心引擎與資金進出特性：",
    ],
    steadyActions: [
      "放大最契合主星特質的主業現金流，並建立紀律化定期配置讓資產穩步複利。",
      "把專業口碑與高毛利技能做成定價護城河，比單純拼工時更能拉開財富差距。",
      "兼顧現金流穩定與中長線佈局，財氣會隨專業資歷逐年墊高。",
    ],
    cautionActions: [
      "高波動標的與高槓桿操作先設硬性上限，守住流動預備金再談進攻收益。",
      "凡涉大額採購、投資或收款條件務必白紙黑字核對，避免情緒化花費與暗耗。",
      "採「先存後花」分帳機制，把應急資金與投資部位隔離最能抗波動。",
    ],
  },
  疾厄宮: {
    palaceName: "疾厄宮",
    classicalSource: "《紫微斗數全書・論疾厄宮》",
    classicalVerse: "疾厄非止論病痛，實為身心承壓之器與深層潛意識所居，須合父母宮參看體質根源。",
    palacePrinciple: "父疾線主先天體質與身心耐受度；星曜五行對應臟腑系統，可作為日常作息保養之參考指標。",
    leadVariants: [
      "就先天體質傾向、臟腑負荷與日常保養來看：",
      "從疾厄宮反映的身心抗壓訊號與作息節律切入：",
      "觀你身體能量消耗特徵與日常養生重點：",
    ],
    steadyActions: [
      "維持規律作息、均衡飲食與每週固定伸展運動，把好體力當成長期複利的根本。",
      "善用健檢數據追蹤自身關鍵指標，順應星曜五行節律調整生活步調最有效。",
      "工作衝刺與靜心修復交替安排，身心穩定自然帶動整體運勢上揚。",
    ],
    cautionActions: [
      "身體出現長期疲勞、睡眠變淺或情緒緊繃即為過載訊號，及早調整作息（不適請諮詢專業醫師）。",
      "避免連續熬夜硬撐與報復性飲食，把減壓儀式排進每週行程表最能防患未然。",
      "留意壓力轉化為腸胃、睡眠或筋骨緊繃，適度減量與定期健康檢查不可省。",
    ],
  },
  遷移宮: {
    palaceName: "遷移宮",
    classicalSource: "《骨髓賦・遷移出外論》",
    classicalVerse: "遷移為命宮之對照，主出外際遇、公眾形象與跨界舞台，動靜得宜則貴人自來。",
    palacePrinciple: "命遷線決定「內在實力如何被外界看見」：舉凡外派、跨區拓展、社群曝光與第一印象皆在此宮。",
    leadVariants: [
      "看你在外的公眾形象、出外機緣與跨界舞台：",
      "從遷移宮展現的社會能見度與異地貴人運來看：",
      "就對外拓展磁場與外界對你的第一印象而論：",
    ],
    steadyActions: [
      "主動爭取公開發表、跨區交流或異業合作機會，你的好運常在走出去後加速顯化。",
      "持續打磨對外專業形象與作品展示頁，能自然吸引高質感貴人與跨界邀約。",
      "適度拓展異地或海外視野，新環境往往能激發比原地更寬廣的上升通道。",
    ],
    cautionActions: [
      "遠行、跳槽或切換新市場前先做足現地調研與備案，切忌僅憑一時衝動倉促轉場。",
      "對外發言與公開承諾多留三分餘地，出行與交通節奏亦宜從容不搶快。",
      "面對陌生合作邀約先查核對方履歷與口碑，穩紮穩打比盲目擴張更安全。",
    ],
  },
  僕役宮: {
    palaceName: "僕役宮",
    classicalSource: "《紫微斗數全書・論奴僕宮》",
    classicalVerse: "僕役今稱交友，主平輩人脈、部屬團隊與廣大受眾口碑，與兄弟宮成兄友之軸。",
    palacePrinciple: "現代社會重社群與團隊協作，僕役宮直指客戶結構、下屬忠誠度與公開圈層的口碑反饋。",
    leadVariants: [
      "從交友圈層、客戶受眾與團隊協作口碑來看：",
      "觀僕役宮呈現的人脈質感、部屬緣分與社群張力：",
      "就你經營團隊下屬與外部客戶的互動模式而言：",
    ],
    steadyActions: [
      "深耕真正認同你專業價值的高黏著客群與核心盟友，長尾口碑會帶來源源不絕的機會。",
      "帶團隊時兼顧清楚制度與適度授權，能把個人戰力放大成穩定的組織複利。",
      "定期回訪老客戶與關鍵夥伴，維護既有信任圈的回報往往遠勝盲目擴張新名單。",
    ],
    cautionActions: [
      "交友與合作重質不重量，遠離言行不一或過度索取的關係以守住自身能量。",
      "涉及團隊權責、外包交付與客戶合約務必白紙黑字確認，防範口頭誤會引發紛爭。",
      "對關鍵專案預留人員異動與進度備援機制，不把風險單押在單一窗口上。",
    ],
  },
  官祿宮: {
    palaceName: "官祿宮",
    classicalSource: "《太微賦・官祿職掌論》",
    classicalVerse: "官祿主事業方向、任事態度與專業成就，與命財三合、與夫妻對照，乃一生施展之正途。",
    palacePrinciple: "官祿宮不只看職位高低，更看「你如何把事情做大做穩」的工作風格、賽道適配與升遷節奏。",
    leadVariants: [
      "在事業賽道選擇、工作模式與專業發展上：",
      "從官祿宮勾勒的職涯主軸與成事風格來看：",
      "觀你職場推進節奏與核心競爭壁壘的建立方式：",
    ],
    steadyActions: [
      "順著本宮星性深耕高門檻核心賽道，用可量化的代表作建立難以取代的專業護城河。",
      "主動承接能鍛鍊全局視野的關鍵專案，資歷與話語權會隨交付品質同步躍升。",
      "將個人優勢制度化、產品化，讓事業從單打獨鬥升級為可持續放大的系統。",
    ],
    cautionActions: [
      "職場轉折或擴張期先備妥緩衝方案與關鍵盟友，避免在資源未齊時孤軍硬衝。",
      "面對權責不清或跨部門摩擦，以書面進度與客觀成果說話最能化阻力為助力。",
      "定期盤點投入產出比，果斷收斂低價值雜務以保護主力戰場的專注度。",
    ],
  },
  田宅宮: {
    palaceName: "田宅宮",
    classicalSource: "《紫微斗數全書・論田宅宮》",
    classicalVerse: "田宅為財之庫藏，內主家運安寧與居所環境，外主不動產配置與中晚年資產沉澱。",
    palacePrinciple: "田宅宮乃總財庫所在（財帛為流量、田宅為存量），並反映居家磁場與家族凝聚力。",
    leadVariants: [
      "就置產資產庫藏、居住環境與家庭根基而言：",
      "從田宅宮反映的資產留存力與居家氛圍來看：",
      "觀你中長期不動產佈局與家族生活底盤：",
    ],
    steadyActions: [
      "把居所整理成清爽有序的能量充電站，並以穩健長線思維逐步厚植核心資產庫。",
      "置產與大額資產配置重地段基本面與現金流安全邊際，時間複利自然發威。",
      "用心經營家庭溫馨感與家人溝通，家運安穩即是事業向外衝刺最強大的後盾。",
    ],
    cautionActions: [
      "不動產簽約、裝修或家族共有資產處理務必核實產權與條款，切忌心急拍板。",
      "控制房貸與固定資產槓桿比例，確保景氣波動時仍握有充裕生活安全墊。",
      "定期清理家中堆積雜物並維護居所動線順暢，有助於安定思緒與守財氣場。",
    ],
  },
  福德宮: {
    palaceName: "福德宮",
    classicalSource: "中州派《紫微斗數講義・福德宮論》",
    classicalVerse: "福德為財帛之對宮，主精神修養、內心安頓與陰騭福澤，亦為隱性財源之總樞。",
    palacePrinciple: "福德宮決定「你快不快樂、扛不扛得住」：精神內耗少則判斷準，對沖財帛故亦主財氣根源。",
    leadVariants: [
      "從內心精神世界、情緒修復力與享福品味來看：",
      "觀福德宮呈現的心理底色、興趣寄託與隱性福澤：",
      "就你面對壓力的內在消化方式與生活幸福感而言：",
    ],
    steadyActions: [
      "培養一至兩項能讓心靜下來的純粹興趣或閱讀習慣，精神飽滿時決策與財運皆更通透。",
      "順應內在審美與價值觀安排生活節奏，懂得適時犒賞自己反而能走得更長久。",
      "多與正向溫潤的良師益友交流，持續滋養內心格局即是最好的人生護城河。",
    ],
    cautionActions: [
      "察覺思緒反覆打轉或過度完美主義時，立刻透過運動、書寫或散步切換狀態以防內耗。",
      "避免用報復性消費或熬夜滑手機來逃避壓力，建立真正能恢復元氣的靜心儀式。",
      "練習把「不可控的擔憂」與「可控的下一步」拆開處理，心安則局自開。",
    ],
  },
  父母宮: {
    palaceName: "父母宮",
    classicalSource: "《斗數發微論・父母文書篇》",
    classicalVerse: "父母又名相貌、文書宮，上主雙親長輩與師長提攜，外主公門體制、法規與合約信用。",
    palacePrinciple: "父疾線關聯原生教養與社會公信力；現代實務尤重直屬主管緣、官方審查、考證升學與合約文書。",
    leadVariants: [
      "就長輩主管緣分、體制互動與合約文書來看：",
      "從父母宮呈現的原生教養底色與上司溝通模式切入：",
      "觀你與資深前輩、正式機構及重要文件的相處節奏：",
    ],
    steadyActions: [
      "善用資深前輩與主管的視野經驗，主動定期回報進度與成果最容易贏得公開背書。",
      "考證進修、公門申辦與正式合約流程按部就班準備周全，信用累積會成為重要資產。",
      "對曾經提攜過你的師長與前輩保持長線問候，長輩貴人緣會隨歲月愈加厚實。",
    ],
    cautionActions: [
      "與權威長輩或嚴格上司有觀念落差時，改用具體事實與書面方案對話勝過正面頂撞。",
      "凡涉正式合約、稅務申報、銀行授信與法規條款務必逐字複核，防範文書疏漏。",
      "把原生家庭的期待與自身人生節奏溫和區分，既盡孝心也守住獨立自主邊界。",
    ],
  },
};

/** 14 Major Stars Authentic Classical Basis & Brightness / SiHua Modulation */
export const ZIWEI_STAR_CLASSICAL_BASIS_DB: Record<string, ZiWeiStarClassicalBasis> = {
  紫微: {
    starName: "紫微",
    classicalSource: "《紫微斗數全書・紫微星問答》",
    classicalVerse: "紫微乃中天帝座，化氣為尊；喜左輔右弼夾拱成君臣慶會，無輔獨坐則成孤君。",
    brightNote: "入廟旺位，帝座威儀與統籌器局充分展開，關鍵時刻自帶定調話語權。",
    neutralNote: "平得之位，穩健掌舵而不張揚，得團隊制度或吉輔呼應即能放大格局。",
    dimNote: "星輝偏柔，較考驗獨立承壓與向下溝通的耐心，切忌孤高硬扛，借重得力夥伴反能轉旺。",
    mutagenNotes: {
      祿: "紫微無化祿，若見宮干飛祿或祿存同度，則為「帝座得祿」，資源匯聚且體面豐厚。",
      權: "生年化權入座，決策果斷力與主導威望倍增，須防過於強勢而壓縮旁人建言空間。",
      科: "生年化科加持，名望清貴、專業公信力出眾，遇難題常能憑聲譽與條理化解。",
      忌: "紫微無化忌，若三方遇他星化忌沖照，宜守住核心原則、避免因愛面子而過度承擔。",
    },
  },
  天機: {
    starName: "天機",
    classicalSource: "《紫微斗數全書・天機星問答》",
    classicalVerse: "天機化氣為善，為兄弟之主、益壽之星；廟旺機謀敏捷，落陷則思多寡斷、心神易動。",
    brightNote: "廟旺得地，策略拆解與舉一反三反應極快，善於在變化中精準抓到最優解。",
    neutralNote: "平和穩運，思慮條理清晰，適合以系統方法與步驟化執行累積成果。",
    dimNote: "亮度偏弱時容易思緒過度發散、在多備案間猶豫耗神，替自己設下決策期限最關鍵。",
    mutagenNotes: {
      祿: "化祿引動智慧生財，點子企劃、顧問分析與趨勢切換皆易轉化為實質收益。",
      權: "化權賦予策劃落地的執行力與專案主導權，把聰明想法推進成真實成果。",
      科: "化科主思路清明、文采與專業口碑並進，極利考證研究、教學與策略諮詢。",
      忌: "化忌最易引發「想太多、鑽牛角尖」與計畫臨時變卦，先做小步驗證勝過空想內耗。",
    },
  },
  太陽: {
    starName: "太陽",
    classicalSource: "《紫微斗數全書・太陽星問答》",
    classicalVerse: "太陽化氣為貴，為官祿之主；寅卯辰巳午未為得地生輝，戌亥子丑失輝則勞心而顯達於後。",
    brightNote: "日麗中天（廟旺），大方坦蕩且公眾號召力強，屬於「先立名聲、資源自隨」的開闊氣象。",
    neutralNote: "日照平和，踏實承擔責任、口碑穩定累積，穩步耕耘便能贏得長期信任。",
    dimNote: "日落失輝（不陷），責任心重卻容易默默替他人操心而勞碌，學會適度授權與先顧好自己節奏最重要。",
    mutagenNotes: {
      祿: "化祿增輝添財，名望與公開影響力直接轉化為豐沛機會與人脈紅利。",
      權: "化權主權威擔當與領袖魄力，在公開舞台與管理位置極具說服力。",
      科: "太陽無化科，若得三方科星會照，則聲譽清亮、專業形象廣受推崇。",
      忌: "化忌主操心過勞、眼壓作息透支，或與父執／強勢角色溝通易生摩擦，凡事留緩衝不硬扛。",
    },
  },
  武曲: {
    starName: "武曲",
    classicalSource: "《紫微斗數全書・武曲星問答》",
    classicalVerse: "武曲化氣為財，為財帛之主，剛毅果決；喜祿存化祿疊財，最忌孤寡過剛而寡合。",
    brightNote: "廟旺剛健，財務敏銳度與執行紀律雙高，靠硬核實力與信用兌現穩步壯大。",
    neutralNote: "平得踏實，公事公辦、重視具體數字與交付品質，屬於愈做愈穩的實幹型。",
    dimNote: "落陷時易顯剛硬緊繃或孤軍奮戰，柔化溝通語氣、保留人情緩衝能大幅減少阻力。",
    mutagenNotes: {
      祿: "正財星得化祿，主實業變現、現金流充沛與長期資本複利，是最紮實的生財結構。",
      權: "化權強化開創魄力與資源調度力，極利金融營運、工程技術與高難度專案攻堅。",
      科: "化科柔化武曲剛氣，以專業信譽與細緻規劃贏得高端信任，化硬碰為巧勝。",
      忌: "化忌須防資金週轉吃緊、過度剛直傷和氣或過度透支體力，務必先守流動性安全墊。",
    },
  },
  天同: {
    starName: "天同",
    classicalSource: "《紫微斗數全書・天同星問答》",
    classicalVerse: "天同化氣為福，為福德之主，溫潤能解厄；不怕微煞激發志氣，反忌過於安逸而志緩。",
    brightNote: "入廟旺位，親和福厚且人緣極佳，常能以柔和協調把複雜局面轉順。",
    neutralNote: "平得安穩，重視生活質感與心理舒坦，建立規律里程碑便能細水長流。",
    dimNote: "亮度偏柔時容易隨遇而安或遇壓力先隱忍委屈，適度外部推力與明確目標反能激發後勁。",
    mutagenNotes: {
      祿: "化祿添福添緣，人際口碑佳且易於享受、美學、服務與慢積富領域獲得豐厚回報。",
      權: "化權為天同注入寶貴的執行推力，能把好點子與好人緣真正推進落地。",
      科: "天同無化科，若會文昌文曲科星，則氣質溫雅、才藝與療癒溝通力備受肯定。",
      忌: "化忌主內心委屈悶結、作息慵懶或協調反覆，坦誠說出真實底線即能迅速解套。",
    },
  },
  廉貞: {
    starName: "廉貞",
    classicalSource: "《紫微斗數全書・廉貞星問答》",
    classicalVerse: "廉貞化氣為囚，為官祿之主、次桃花星；清白能相、精明有度，見煞忌則防官非執念。",
    brightNote: "廟旺清貴，審美精準且公關與規則拿捏老練，擅長處理高門檻複雜局面。",
    neutralNote: "平和收斂，原則清晰、重細節呈現，在合規與專業框架下表現穩健。",
    dimNote: "落陷時好勝心與情緒張力偏高，面對合約條款與人際灰色地帶務必冷靜守法。",
    mutagenNotes: {
      祿: "化祿主高端人脈變現、品牌美學溢價與跨界公關紅利，魅力與收益並進。",
      權: "廉貞無化權，若三方見權星相助，則組織掌控力與高壓談判手腕極具份量。",
      科: "廉貞無化科，得科星會照可顯著收斂鋒芒，以專業口碑與法度分明服眾。",
      忌: "化忌乃廉貞最須警戒之象：嚴守合約合規、情緒煞車與情感邊界即可逢凶化吉。",
    },
  },
  天府: {
    starName: "天府",
    classicalSource: "《紫微斗數全書・天府星問答》",
    classicalVerse: "天府乃南斗令星，財帛田宅之主，化氣為賢能令德；喜祿存化祿實庫，忌空劫露庫。",
    brightNote: "廟旺厚重，器度包容且資源庫藏豐實，天生具備化混亂為穩健體系的定海神針能力。",
    neutralNote: "平得守成，講信用重安全邊際，適合中長線資源積累與團隊維穩。",
    dimNote: "星勢偏平守時容易過於求穩而錯過轉型窗口，先保核心底盤再撥小比例試新最穩。",
    mutagenNotes: {
      祿: "天府無生年化祿（僅見飛祿或祿存同度），逢祿則「財庫豐盈」，資產留存力大增。",
      權: "天府無化權，若三方見權星會照，則管理威望與組織治理格局更上層樓。",
      科: "部分派別以天府化科論信用公信力，主誠信著稱、資源託付度極高。",
      忌: "天府不化忌，最須防空劫同度造成「露庫」無備用金，守住緊急預備金即穩。",
    },
  },
  太陰: {
    starName: "太陰",
    classicalSource: "《紫微斗數全書・太陰星問答》",
    classicalVerse: "太陰化氣為富，為田宅之主；酉戌亥子丑夜生為水澄桂萼，卯辰巳午未失輝則柔而多慮。",
    brightNote: "月朗天門（廟旺），細膩優雅且極具長線積富與美學洞察力，默默布局便能成氣候。",
    neutralNote: "月色柔和，善於靜觀局勢與累積複利，適合內容、設計、財務與長期資產規劃。",
    dimNote: "亮度偏弱時情緒易受環境牽動、容易暗自操心或壓抑感受，規律睡眠與溫和表達最能養氣。",
    mutagenNotes: {
      祿: "化祿主積富豐沛、長線資產與生活美學賽道收穫頗豐，屬於越沉澱越值錢的曲線。",
      權: "化權為溫潤太陰增添主導魄力與管理實權，柔中帶剛、執行力出眾。",
      科: "化科主才情清雅、審美品味與專業口碑極佳，在女性、文化與研究領域格外吃香。",
      忌: "化忌須防情緒內耗、財務判斷受心情牽動或與母系／女性溝通誤解，宜理性核對事實。",
    },
  },
  貪狼: {
    starName: "貪狼",
    classicalSource: "《紫微斗數全書・貪狼星問答》",
    classicalVerse: "貪狼化氣為桃花，主禍福慾望與多才技藝；喜火鈴激發成暴發之格，見空曜反轉清雅才藝。",
    brightNote: "廟旺生輝，多才多藝、商業嗅覺與人際磁場皆強，極擅長跨界破冰與打開流量。",
    neutralNote: "平得靈活，學習上手快、創意點子多，聚焦一條王牌主線便能把才華變現。",
    dimNote: "落陷時易因興趣太廣、應酬過多或急於求快而分散戰果，自律聚焦是翻身關鍵。",
    mutagenNotes: {
      祿: "化祿引動人脈財、偏財與跨界商機，舞台表現力與市場吸睛度大幅躍升。",
      權: "化權讓多元才華轉化為強大開拓野心與資源掌控力，適合商業拓展與品牌領軍。",
      科: "貪狼無化科，見文昌文曲或空曜反能把世俗桃花昇華為高雅藝術與專業魅力。",
      忌: "化忌最忌貪快追高、戰線過多或情感邊界模糊，收斂慾望專攻核心本業反能厚積薄發。",
    },
  },
  巨門: {
    starName: "巨門",
    classicalSource: "《紫微斗數全書・巨門星問答》",
    classicalVerse: "巨門化氣為暗，主是非口舌與深度剖析；喜太陽照拂化暗為明，或見祿權以口才專業立業。",
    brightNote: "廟旺得明，邏輯剖析與說服表達力極強，極適合研究、顧問、法務、講師與深度內容。",
    neutralNote: "平和細究，對細節與真相敏銳，善用客觀證據與條理溝通最能建立權威。",
    dimNote: "落陷暗氣較重，容易因語氣太直或過度猜疑引發無謂誤解，先同理再指正即可大幅開運。",
    mutagenNotes: {
      祿: "化祿化暗為明，主「以口生財」——顧問諮詢、教學演說、談判與知識變現特別順遂。",
      權: "化權賦予發言權威與論理份量，專業觀點一針見血、容易成為領域意見領袖。",
      科: "巨門無化科，若得科星同會，則研究深度與口碑公信力並進、遠離口舌紛擾。",
      忌: "化忌為是非口舌與猜疑內耗之訊號，簽約留白紙黑字、少參與背後議論即可全身而退。",
    },
  },
  天相: {
    starName: "天相",
    classicalSource: "《紫微斗數全書・天相星問答》",
    classicalVerse: "天相化氣為印，為官祿之佐星，逢善則善、逢惡則惡，最重左右夾宮（財蔭夾印或刑忌夾印）。",
    brightNote: "廟旺端莊，協調分寸與公信力極佳，是團隊與客戶最信賴的門面與幕僚支柱。",
    neutralNote: "平和得體，重視公平承諾與制度秩序，能穩妥把多方資源整合到位。",
    dimNote: "落陷時易因過度顧全大局或礙於人情而委屈自己，立清楚原則底線比一味配合更重要。",
    mutagenNotes: {
      祿: "天相不化祿，若得鄰宮化祿與天梁夾拱成「財蔭夾印」，乃上等資源庇蔭格局。",
      權: "天相不化權，逢權星會照時幕僚協調力直轉為實務管理權威。",
      科: "天相不化科，會科星則儀態專業與合約公信力倍受體制認可。",
      忌: "天相不化忌，惟最忌鄰宮化忌與擎羊形成「刑忌夾印」，凡涉作保、簽約務必慎審。",
    },
  },
  天梁: {
    starName: "天梁",
    classicalSource: "《紫微斗數全書・天梁星問答》",
    classicalVerse: "天梁化氣為蔭，為父母之主、壽星解厄之神；必歷微險而後見吉，清高重原則而忌孤高。",
    brightNote: "廟旺清貴，長者風範與逢凶化吉的危機處理力極強，口碑護城河愈老愈值錢。",
    neutralNote: "平和穩重，重道義與風控把關，適合顧問、教育、醫療、稽核與長期治理。",
    dimNote: "亮度偏弱時容易替別人操心過多或顯得愛說教，收起過度說理、留出平等傾聽更得人心。",
    mutagenNotes: {
      祿: "化祿主長輩庇蔭、資歷變現與專業清祿，惟忌過度計較名利而失清高本色。",
      權: "化權主稽核權威、制度制定與資深決策力，在團隊中具備定海神針般的份量。",
      科: "化科為天梁最喜之象，主學術聲望、專業公信力與逢凶化吉之貴人解圍。",
      忌: "天梁不化忌，若遇三方他星化忌沖照，切忌孤高硬拗，善用專業制度即可化險為夷。",
    },
  },
  七殺: {
    starName: "七殺",
    classicalSource: "《紫微斗數全書・七殺星問答》",
    classicalVerse: "七殺乃南斗將星，化氣為權，主肅殺開創；入廟獨行千里、喜紫微制化為權，落陷防急躁波折。",
    brightNote: "入廟朝斗，開創魄力與逆境扛壓戰力一流，愈是高難度破局愈能殺出重圍。",
    neutralNote: "平得果決，行動效率高、愛憎分明，配合清楚策略節奏即可穩步攻城略地。",
    dimNote: "落陷時衝勁易轉為急躁硬碰或體能透支，先設安全緩衝與風險停損再出手最穩。",
    mutagenNotes: {
      祿: "七殺不化祿，若三方會化祿或祿存，則「將星得餉」，開拓戰果能快速轉化為實質收益。",
      權: "七殺不化權，本身即帶將星威權，會權星時攻堅領袖氣勢極強。",
      科: "七殺不化科，得科星會照可大幅增添謀略深度與公關圓融度。",
      忌: "七殺不化忌，遇三方煞忌沖動時須嚴控情緒急煞、出行安全與重壓風險。",
    },
  },
  破軍: {
    starName: "破軍",
    classicalSource: "《紫微斗數全書・破軍星問答》",
    classicalVerse: "破軍乃北斗耗星，化氣為耗，主先破後立；不喜靜守常規，喜化祿制其耗氣而開創大局。",
    brightNote: "入廟旺位，大破大立的革新膽識與藍海開創力驚人，常能藉結構升級完成人生跳級。",
    neutralNote: "平得求變，善於打破低效舊慣性、從零打造新模式，配合階段驗證更穩。",
    dimNote: "落陷時波動幅度與資源損耗偏大，切忌為變而變，每次大轉彎前先留足退路與現金。",
    mutagenNotes: {
      祿: "破軍最喜化祿！「以祿制耗」把開創消耗轉化為跳級式新市場紅利，破舊立新大有可為。",
      權: "化權賦予革新主導權與強大執行魄力，適合組織轉型、新產品開拓與領軍變革。",
      科: "破軍不化科，若三方見科星調和，革新步驟更有章法、減少衝動代價。",
      忌: "破軍不化忌，若三方疊入煞忌則須嚴控現金流斷裂與過度激進的決策波動。",
    },
  },
};

export interface GroundedPalaceStarReading {
  reading: string;
  modulationNote: string;
  classicalSource: string;
  classicalVerse: string;
}

/**
 * Compose a diversified, classically grounded reading for a Major Star inside a specific palace,
 * incorporating brightness (廟/旺/得/利/平/不/陷), borrowed-star status, and natal SiHua.
 */
export function composePalaceStarGroundedReading(params: {
  starName: string;
  palaceName: string;
  baseReading: string;
  brightness?: string;
  borrowed?: boolean;
  borrowedFrom?: string;
  mutagen?: string;
}): GroundedPalaceStarReading {
  const { starName, palaceName, baseReading, brightness, borrowed, borrowedFrom, mutagen } = params;
  const basis = ZIWEI_STAR_CLASSICAL_BASIS_DB[starName];

  if (!basis) {
    return {
      reading: baseReading,
      modulationNote: "",
      classicalSource: "《紫微斗數全書》",
      classicalVerse: "",
    };
  }

  const parts: string[] = [];

  if (borrowed) {
    const fromLabel = borrowedFrom ? (borrowedFrom.endsWith("宮") ? borrowedFrom : `${borrowedFrom}宮`) : "對宮";
    parts.push(`此星為借自【${fromLabel}】的對宮能量（約七成顯化），在${palaceName}表現具高度彈性，尤受環境與流年牽動。`);
  }

  if (brightness === "廟" || brightness === "旺") {
    parts.push(basis.brightNote);
  } else if (brightness === "不" || brightness === "陷") {
    parts.push(basis.dimNote);
  } else if (brightness) {
    parts.push(basis.neutralNote);
  }

  if (mutagen && (mutagen === "祿" || mutagen === "權" || mutagen === "科" || mutagen === "忌")) {
    parts.push(basis.mutagenNotes[mutagen]);
  }

  return {
    reading: baseReading,
    modulationNote: parts.join(" "),
    classicalSource: basis.classicalSource,
    classicalVerse: basis.classicalVerse,
  };
}

/**
 * Resolve the authoritative classical basis for a given palace (combining palace canon & primary star).
 */
export function getPalaceClassicalBasis(
  palaceName: string,
  primaryStarName?: string
): {
  source: string;
  verse: string;
  palacePrinciple: string;
} {
  const norm = palaceName.endsWith("宮") ? palaceName : `${palaceName}宮`;
  const palaceCanon = ZIWEI_TWELVE_PALACE_CANONS[norm] || ZIWEI_TWELVE_PALACE_CANONS["命宮"];
  const starBasis = primaryStarName ? ZIWEI_STAR_CLASSICAL_BASIS_DB[primaryStarName] : undefined;

  return {
    source: starBasis
      ? `${palaceCanon.classicalSource} × ${starBasis.classicalSource}`
      : palaceCanon.classicalSource,
    verse: palaceCanon.classicalVerse,
    palacePrinciple: palaceCanon.palacePrinciple,
  };
}

/** Deterministic diversified phrasing pools for synthesizePalaceReading (eliminates 12-palace boilerplate repetition) */
export function buildDiversifiedStarPlainClause(params: {
  seed: string;
  isEmptyPalace: boolean;
  borrowedFrom: string;
  majorNames: string[];
  hasBright: boolean;
  hasDim: boolean;
}): string {
  const { seed, isEmptyPalace, borrowedFrom, majorNames, hasBright, hasDim } = params;
  const joined = majorNames.join("＋");

  if (isEmptyPalace) {
    return pickDeterministicVariant(seed, [
      `此宮無正曜坐守（空宮），依古法借對宮【${borrowedFrom}】的「${majorNames.join("、")}」約七成星性運作，特色是可塑性極高、非常看同行圈層與環境磁場。`,
      `本宮屬無主星之空宮格局，引動對宮【${borrowedFrom}】「${majorNames.join("、")}」七成能量來呼應，屬於「遇強則強、以境造局」的高彈性結構。`,
      `此處為空宮借星結構，承接對宮【${borrowedFrom}】的「${majorNames.join("、")}」特質，好處是不被單一框架鎖死，選對平台與合拍夥伴最能放大成果。`,
    ]);
  }

  if (hasBright) {
    return pickDeterministicVariant(seed, [
      `由【${joined}】坐鎮且主星得廟旺高位，代表你在這一領域天生手感順、底氣紮實，容易發揮主導優勢。`,
      `【${joined}】入廟旺得地坐守，星力展現飽滿清晰，在此主題上具備較高自主權與長期成事條件。`,
      `主星【${joined}】處於高亮度旺相位置，能量純度足、施展空間寬，只要對準方向便能穩步拉開差距。`,
    ]);
  }

  if (hasDim) {
    return pickDeterministicVariant(seed, [
      `由【${joined}】坐鎮，主星亮度偏柔（平陷），屬於「前期須多花心力磨合、中後期愈做愈純熟」的倒吃甘蔗結構。`,
      `【${joined}】星輝較為內斂，在此領域較重方法論與耐心打底，避開急躁冒進反而能磨出紮實真功夫。`,
      `主星【${joined}】落在偏柔宮位，前期雖難免多幾分試錯與承擔，卻也因此培養出比常人更強的實戰韌性。`,
    ]);
  }

  return pickDeterministicVariant(seed, [
    `由【${joined}】平和坐鎮，整體節奏穩健耐跑，只要方向對準核心需求就能穩定累積可見成果。`,
    `【${joined}】得中平之氣坐守，既不躁進也不失穩度，適合以長期主義與紀律步調逐步放大格局。`,
    `主星【${joined}】穩居本宮，結構紮實少大起大落，按部就班深耕即可建立可靠的個人優勢。`,
  ]);
}

export function buildDiversifiedAuxClause(
  seed: string,
  kind: "benefic" | "brightMalefic" | "harshMalefic" | "nativeLu" | "nativeJi",
  label: string
): string {
  switch (kind) {
    case "benefic":
      return pickDeterministicVariant(`${seed}:ben`, [
        `本宮自帶【${label}】輔佐，關鍵時刻容易遇到貴人提攜、好工具或制度助力`,
        `同宮見吉輔【${label}】相襯，讓主星發揮更從容，往往能用更省力的方法達成目標`,
        `喜見【${label}】同度加分，在資源銜接、方法優化與外緣支持上多了一層保護傘`,
      ]);
    case "brightMalefic":
      return pickDeterministicVariant(`${seed}:bmal`, [
        `雖見【${label}】同度，但落在廟旺受控位反能化壓力為攻堅魄力與抗壓狠勁`,
        `同宮【${label}】得廟旺之氣，屬於「以煞激權」格局，在競爭場合反能激發突破動能`,
        `【${label}】處於廟旺可控狀態，遇挑戰時能轉化為果斷執行力，只要記得收斂鋒芒即可`,
      ]);
    case "harshMalefic":
      return pickDeterministicVariant(`${seed}:hmal`, [
        `同見【${label}】牽動，實戰上代表此處節奏易有突發起伏或暗耗，慢半拍複核細節比硬衝省事`,
        `本宮夾帶【${label}】考驗，推動過程中較易遇到插曲或摩擦，預留安全緩衝與停損線最穩`,
        `須留意【${label}】帶來的波動與耗損訊號，凡涉重大決定宜多方查核、切忌在情緒上頭時拍板`,
      ]);
    case "nativeLu":
      return pickDeterministicVariant(`${seed}:lu`, [
        `加上生年【${label}化祿】坐守，投入的心力與時間較容易轉化為正向回饋與豐沛機會`,
        `逢生年【${label}化祿】加持，自帶資源磁場與順水推舟的良性循環`,
        `喜得生年【${label}化祿】入宮，為此領域注入活水，深耕經營往往能收穫超額回報`,
      ]);
    case "nativeJi":
      return pickDeterministicVariant(`${seed}:ji`, [
        `加上生年【${label}化忌】落此，代表你對這塊特別上心執著，學會適度鬆手、設好界線反而更順`,
        `見生年【${label}化忌】同度，容易因過度在意而用力過猛，把標準拆成小步目標能大幅降壓`,
        `生年【${label}化忌】提醒你此處乃一生功課所在，愈能以平常心與清楚規則應對，愈能化忌為專精`,
      ]);
  }
}
