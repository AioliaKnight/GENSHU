/**
 * GENSHU · 玄樞 — 《斗數準繩》落陷救應 × 《斗數發微論》星曜體用典籍庫（20 條）
 *
 * 補完《紫微斗數全書》中關鍵的「落陷救應法」、「空宮借星辨證」與去性別偏見之現代專業轉譯，
 * 每條均內建 3 組確定性白話變體（plainReadings）與覆寫／解救條件，避免單調套版與宿命論。
 * Pure TypeScript data module (zero DOM / Next.js imports).
 */

import { pickDiversifiedVariant } from "./narrativeDiversificationDB";

export interface DoushuGujiCanonEntry {
  ruleId: string;
  sourceBook: "《斗數準繩》" | "《斗數發微論》" | "《斗數骨髓賦補遺》";
  title: string;
  starTags: string[];
  precedenceTier: "L3 主導" | "L2 顯著" | "L1 輔助";
  originalVerse: string;
  mitigationCondition: string;
  plainReadings: readonly [string, string, string];
  modernAction: string;
}

export const ZIWEI_DOUSHU_GUJI_20_DB: DoushuGujiCanonEntry[] = [
  {
    ruleId: "DZ-01",
    sourceBook: "《斗數準繩》",
    title: "太陽落陷逢巨門祿存・暗中生明",
    starTags: ["太陽", "巨門", "祿存"],
    precedenceTier: "L2 顯著",
    originalVerse: "太陽落陷雖主勞心，若會巨門化權祿或祿存同度，反主以口才專業馳名遠方。",
    mitigationCondition: "若再遇擎羊陀羅重夾且無吉化，則須防過度透支體力與眼壓疲勞。",
    plainReadings: [
      "落陷太陽並非無光，而是把光芒轉向幕後深耕、跨時區國際業務或專業研究；只要搭配清晰表達與資源（祿存），反而能走出長線名聲。",
      "你習慣先替別人解決麻煩再顧自己，學會把熱心轉化為有報價、有制度的專業服務，辛勞就能直接換來對等回報。",
      "在需要深度溝通、顧問諮詢或跨境協作的舞台上，落陷太陽的細膩耐力往往比高調張揚更讓人信服。",
    ],
    modernAction: "鎖定顧問、跨境或深夜深度創作賽道，避免無償扛下過多情緒勞動。",
  },
  {
    ruleId: "DZ-02",
    sourceBook: "《斗數準繩》",
    title: "太陰落陷逢文曲化科・靜水深流",
    starTags: ["太陰", "文曲", "化科"],
    precedenceTier: "L2 顯著",
    originalVerse: "太陰失輝易多思慮，得文曲化科相輔，則陰柔轉為審美精微與財務佈局之智。",
    mitigationCondition: "若同時見火鈴沖破，則情緒起伏偏大，宜維持固定睡眠與低噪音環境。",
    plainReadings: [
      "落陷太陰帶來高度敏銳的情緒雷達與美感細節；只要用系統化創作、財務規劃或策展（文曲化科）承接，敏感就會變成頂級專業天賦。",
      "你對環境氛圍與人際細微變化特別有感，與其強迫自己參與高壓硬碰硬競爭，不如深耕重視質感與耐心的長期領域。",
      "把內心的細膩思緒轉化為文字、設計或穩健資產配置，靜水深流的複利會替你累積驚人底氣。",
    ],
    modernAction: "透過系統化筆記、美感作品或穩健理財將細膩洞察轉為可累積資產。",
  },
  {
    ruleId: "DZ-03",
    sourceBook: "《斗數準繩》",
    title: "廉貞落陷逢祿存・化囚為權",
    starTags: ["廉貞", "祿存", "天府"],
    precedenceTier: "L3 主導",
    originalVerse: "廉貞落陷最怕化忌逢煞成刑囚，若得祿存或天府同會，則收斂鋒芒轉為合規掌權。",
    mitigationCondition: "若未見祿存又逢白虎化忌，當年簽約與法務合規務必逐字審閱。",
    plainReadings: [
      "廉貞自帶強烈原則感與公關張力；當旁邊有穩重資源與制度護欄（祿存／天府）托底時，原本容易擦槍走火的鋒芒會轉成高階管理與談判手腕。",
      "你處理複雜利害關係很有直覺，關鍵在於把所有合作承諾落回書面制度，就能把風險徹底鎖死在可控範圍。",
      "越懂得以制度保護自己的熱情與創意，廉貞的精準執行力就越能替你打開高門檻舞台。",
    ],
    modernAction: "所有合作與財務往來維持書面留痕與合規審查，以制度放大管理權威。",
  },
  {
    ruleId: "DZ-04",
    sourceBook: "《斗數準繩》",
    title: "巨門化忌逢太陽廟旺・解暗生輝",
    starTags: ["巨門", "太陽"],
    precedenceTier: "L3 主導",
    originalVerse: "巨門本主暗蔽是非，唯得廟旺太陽照耀，則陰霾盡散，反以深度剖析與辯才成名。",
    mitigationCondition: "若太陽同落陷地，則須刻意練習「先肯定、再提問」的溫和溝通框架。",
    plainReadings: [
      "巨門的懷疑與追根究柢不是缺點，而是頂尖研究員、稽核師與談判專家的標配；搭配公開透明的溝通態度（廟旺太陽），就能把誤解化為專業信任。",
      "你看穿漏洞的速度比別人快，提出質疑時附上具體數據與解方，就能把潛在口舌轉為無可取代的話語權。",
      "越公開、越結構化地呈現你的分析過程，巨門的深度洞察就越容易為你贏得尊重。",
    ],
    modernAction: "用結構化數據報告取代口頭爭辯，把追根究柢的能力用在研究、顧問或法務。",
  },
  {
    ruleId: "DZ-05",
    sourceBook: "《斗數準繩》",
    title: "天同落陷見煞・反激發破繭動能",
    starTags: ["天同", "擎羊", "火星"],
    precedenceTier: "L2 顯著",
    originalVerse: "天同福星本喜安逸，適度見煞反成激發之功，先歷磨練而後享實質厚福。",
    mitigationCondition: "若煞星過重且無祿科調和，則易身心疲憊，須安排階段性休整。",
    plainReadings: [
      "天同天生追求和諧與舒適感，適度的外部挑戰與時間壓力反而能推你走出安逸圈，逼出連自己都驚訝的執行力。",
      "這是一組「先苦後甘」的成長格局——前期經歷過的磨合與壓力，最終都會轉化為你後半段安穩享受生活的真實底氣。",
      "別因為害怕衝突而放棄該爭取的資源，把壓力拆解為可執行的小步驟，你會越走越從容。",
    ],
    modernAction: "替自己設定明確的階段里程碑與適度外部問責機制，避免陷入拖延安逸。",
  },
  {
    ruleId: "DZ-06",
    sourceBook: "《斗數準繩》",
    title: "武曲逢煞守財・以技藝實業化剛為利",
    starTags: ["武曲", "擎羊", "陀羅"],
    precedenceTier: "L2 顯著",
    originalVerse: "武曲財星性剛，逢煞易主孤克勞碌，唯走專精技藝、金融風控或實業深耕，反能聚大財。",
    mitigationCondition: "若見祿存或化祿同度，則剛中帶潤，商業變現與談判空間顯著擴大。",
    plainReadings: [
      "武曲講求效率、結果與真金白銀的回報，遇到壓力環境反而更能激發你的務實執行力；深耕硬核技術、金融或實業最能發揮優勢。",
      "你的溝通直接俐落，在職場上切忌把「對事不對人」變成冷硬疏離，適度加入一點合作溫度會讓財路更順。",
      "靠真本事與紀律複利積累的資產最牢靠，遠離情緒化短線博弈就能穩步致富。",
    ],
    modernAction: "聚焦可量化回報的專業與實業賽道，合作時兼顧效率與關係溫度。",
  },
  {
    ruleId: "DZ-07",
    sourceBook: "《斗數發微論》",
    title: "紫微無輔弼・孤君須借團隊系統成事",
    starTags: ["紫微", "左輔", "右弼"],
    precedenceTier: "L3 主導",
    originalVerse: "紫微尊星最喜百官朝拱，若無左輔右弼相佐，號為孤君，主凡事親力親為而勞心。",
    mitigationCondition: "若大限流年逢輔弼天魁天鉞會照，則孤君得助，權責與格局同步放大。",
    plainReadings: [
      "紫微自帶高標準與全局掌控欲；當身邊缺少得力副手（輔弼）時，最容易陷入「覺得別人做不夠好乾脆自己扛」的過勞循環。",
      "你的真正升級點不在於自己變身超人，而在於建立可複製的團隊分工與授權系統，讓對的人替你分擔執行面。",
      "把高標準用來設計架構與把關品質，把日常流程交給制度與夥伴，你的領導氣場就能輕鬆放大。",
    ],
    modernAction: "練習分級授權與建立標準作業流程，主動結盟互補型執行夥伴。",
  },
  {
    ruleId: "DZ-08",
    sourceBook: "《斗數發微論》",
    title: "天府空露・守庫先固現金流再談擴張",
    starTags: ["天府", "地空", "地劫", "祿存"],
    precedenceTier: "L2 顯著",
    originalVerse: "天府為財庫之星，見祿則庫滿，逢空劫則為露庫，主外華內虛，先固本而後可圖進。",
    mitigationCondition: "若三方會祿存或武曲化祿，則庫源不絕，空劫轉為創意研發與跨界投入。",
    plainReadings: [
      "天府擅長統籌資源與維持體面格局，但逢空劫時最怕為了撐場面或盲目擴張而拉薄現金流底盤。",
      "只要把緊急預備金與固定儲蓄自動化鎖住，你的穩健管理力與資源調度天賦就能無後顧之憂地發揮。",
      "先守住核心現金流再評估新投資，比追逐表面排場更能帶你走過景氣循環。",
    ],
    modernAction: "建立自動化分帳與至少半年緊急預備金，重大開支前先做現金流壓力測試。",
  },
  {
    ruleId: "DZ-09",
    sourceBook: "《斗數發微論》",
    title: "天機浮動得天梁・巧思落地為智庫",
    starTags: ["天機", "天梁"],
    precedenceTier: "L2 顯著",
    originalVerse: "天機善變多謀，得天梁蔭星同會，則浮動收斂為老成謀略，長於策劃、顧問與系統設計。",
    mitigationCondition: "若逢化忌加擎羊，則思緒容易打結鑽牛角尖，宜用清單拆解減壓。",
    plainReadings: [
      "天機的反應速度配上天梁的沉穩原則，讓你既能想出巧妙破局點子，又能顧及長期合規與風險邊界，是天生的軍師與架構師組合。",
      "面對複雜專案時，你擅長一眼拆解因果鏈與設計備案，記得避免為了追求完美方案而延後啟動時間。",
      "你的核心價值在於「用腦力省掉團隊十年彎路」，顧問、產品架構與策略規劃都是絕佳舞台。",
    ],
    modernAction: "將腦中策略沉澱為可執行的架構圖與決策清單，設定明確啟動時限。",
  },
  {
    ruleId: "DZ-10",
    sourceBook: "《斗數發微論》",
    title: "七殺破軍貪狼・動盪格局之結構化收網",
    starTags: ["七殺", "破軍", "貪狼"],
    precedenceTier: "L3 主導",
    originalVerse: "殺破狼竹蘿三限，主開創變革與人生大幅度轉軌，重在變中有章、攻後能守。",
    mitigationCondition: "若會見祿存或化祿，則每次大膽轉型都能帶回實質資源躍升。",
    plainReadings: [
      "殺破狼組合天生不甘於一成不變，你的人生躍升往往不是靠平穩熬年資，而是靠幾次看準趨勢的果斷破局與轉軌。",
      "真正的考驗不在於敢不敢衝，而在於每次攻城掠地後，是否懂得停下來建立制度、收攏獲利並穩住戰果。",
      "把開創熱血用在市場變革、新產品孵化或危機重整上，你的膽識會換來極高溢價。",
    ],
    modernAction: "採「階段衝刺＋定期收網鎖利」節奏，每次轉型皆設定明確停損與留存指標。",
  },
  {
    ruleId: "DZ-11",
    sourceBook: "《斗數發微論》",
    title: "天相受夾辨微・財蔭夾印 vs 刑忌夾印",
    starTags: ["天相", "化祿", "化忌"],
    precedenceTier: "L3 主導",
    originalVerse: "天相印星最重鄰宮夾輔：逢祿蔭相夾則左右逢源，逢羊陀化忌夾制則處境受限。",
    mitigationCondition: "若遇刑忌夾制，宜退居專業標準與合規守門人角色，切忌替人作保背鍋。",
    plainReadings: [
      "天相像高階幕僚與信任樞紐，你對環境與合作夥伴的品質極度敏感——選對團隊能讓你如魚得水，選錯環境則容易替人收拾爛攤子。",
      "這條古法提醒你：挑老闆、挑合夥人與看清合約條款，對你的重要性甚至超過單純努力加班。",
      "保持中立專業與清晰承諾界線，能讓你長期成為各方都信賴的關鍵協調者。",
    ],
    modernAction: "慎選合作團隊與平台體質，絕不替權責不清的專案口頭背書或作保。",
  },
  {
    ruleId: "DZ-12",
    sourceBook: "《斗數發微論》",
    title: "空宮借星辨證・先看本宮三方再論對宮",
    starTags: ["空宮", "借星"],
    precedenceTier: "L2 顯著",
    originalVerse: "命無正曜非為貧賤，乃隨環境與對宮遷移星情而變，宜先定本宮輔煞，再借對宮主星。",
    mitigationCondition: "若本宮獨坐祿存或文昌文曲，則自身定力仍在，不致隨波逐流。",
    plainReadings: [
      "空宮不是缺乏天賦，而是極高的環境適應力與可塑性——你像變色龍一樣能迅速吸收周遭高手的優點並融會貫通。",
      "因為容易受環境磁場影響，替自己刻意挑選高水準圈子、好導師與清晰目標，比盲目硬撐更關鍵。",
      "出外發展、跨領域合作或借力大平台，往往比閉門造車更能激發你的全部潛能。",
    ],
    modernAction: "刻意經營高能量同儕圈與優質平台，善用借力整合放大個人產出。",
  },
  {
    ruleId: "DZ-13",
    sourceBook: "《斗數骨髓賦補遺》",
    title: "女命與現代職涯去偏見轉譯・自主掌權格",
    starTags: ["紫微", "天府", "武曲", "太陽"],
    precedenceTier: "L2 顯著",
    originalVerse: "古賦論剛星入命多以舊俗為忌，然於當代社會，主獨立決斷、專業掌權與事業有成。",
    mitigationCondition: "關係經營只需避開將職場指揮慣性直接帶回家中，即可事業感情雙贏。",
    plainReadings: [
      "古籍對剛強主星的舊時代評價已不適用現代職場——這代表極佳的獨立決策力、專業掌控感與創造個人事業版圖的實力。",
      "你天生適合在專業領域獨當一面，選擇尊重彼此獨立空間、能並肩成長的伴侶，遠比迎合傳統框架更能獲得長久幸福。",
      "把果斷與扛責的能力盡情發揮在事業舞台上，回到親密關係時適度卸下鎧甲，就能兼顧成就與溫度。",
    ],
    modernAction: "大方承接管理與專業主導角色，親密關係採平等分工與雙向溝通模式。",
  },
  {
    ruleId: "DZ-14",
    sourceBook: "《斗數骨髓賦補遺》",
    title: "文昌文曲化科・以著述標準與知識資產留名",
    starTags: ["文昌", "文曲", "化科"],
    precedenceTier: "L1 輔助",
    originalVerse: "昌曲化科入命官，主文思清雅、考試評鑑順遂，長於著述、教學與知識傳播。",
    mitigationCondition: "若同時見化忌，則須留意文書合約細節與著作權歸屬。",
    plainReadings: [
      "你的核心複利來自「把經驗寫下來、講清楚」——文章、課程、標準文件與公開演講都是替你自動累積信用與機會的資產。",
      "在證照考核、專業評選與口碑傳播上天生佔有優勢，越懂得把隱性經驗結構化輸出，身價拉開得越快。",
      "持續維持閱讀與公開書寫習慣，知識資產會成為你穿越景氣波動的護城河。",
    ],
    modernAction: "建立公開知識庫、代表作專欄或教學課程，將專業聲譽複利化。",
  },
  {
    ruleId: "DZ-15",
    sourceBook: "《斗數骨髓賦補遺》",
    title: "祿逢沖破辨微・吉處藏凶之風控節奏",
    starTags: ["化祿", "祿存", "化忌", "地空", "地劫"],
    precedenceTier: "L3 主導",
    originalVerse: "祿逢沖破，吉處藏凶；財源雖旺而易見突發漏損，必先設防線方能留住實利。",
    mitigationCondition: "若提前分流資金至低波動長期部位，可將沖破損耗壓至最低。",
    plainReadings: [
      "這是一組「進帳能力很強，但同時誘惑與突發開支也不少」的訊號——最忌諱在行情最好、最順風的時候無上限加碼。",
      "每次迎來獎金、爆單或投資獲利時，第一時間先撥出固定比例鎖進安全資產，就能把過路財神變成真正留得住的淨資產。",
      "順境時多一分風控紀律，就能徹底改寫祿逢沖破的歷史劇本。",
    ],
    modernAction: "獲利入帳立即執行固定比例鎖利轉存，嚴禁順風期盲目擴張槓桿。",
  },
  {
    ruleId: "DZ-16",
    sourceBook: "《斗數發微論》",
    title: "忌星入財官 vs 入六親・資源聚焦與界線功課",
    starTags: ["化忌"],
    precedenceTier: "L2 顯著",
    originalVerse: "化忌乃收斂執著之氣：入我宮（命財官田）主專注深耕，入他宮則須防過度付出而失衡。",
    mitigationCondition: "若能以清晰契約與界線管理他宮互動，化忌執著亦可轉為深度忠誠與專注。",
    plainReadings: [
      "化忌不必然等於倒楣，而是代表你最在意、最容易投入大量心力的地方；落在本位宮時，反而常造就極度專注的專業職人。",
      "若化忌落在人際或合作宮位，提醒你在幫別人扛責任前先確認對等界線，別讓過度操心變成關係壓力。",
      "看懂化忌落在哪個領域，就等於拿到人生的防漏清單，提早設好制度即可化執念為深耕力。",
    ],
    modernAction: "將化忌的專注力導向自身核心專業，對外部人際建立清晰對等的付出界線。",
  },
  {
    ruleId: "DZ-17",
    sourceBook: "《斗數準繩》",
    title: "天梁化祿・專業解難與長線清譽變現",
    starTags: ["天梁", "化祿"],
    precedenceTier: "L1 輔助",
    originalVerse: "天梁蔭星化祿，雖多經波折解難，然越能替人排憂解紛，聲譽與實質回報越見豐厚。",
    mitigationCondition: "須留意勿因過度愛惜羽毛而錯失合理報價，專業解難本該對應合理報酬。",
    plainReadings: [
      "天梁化祿最擅長處理別人覺得棘手的審核、危機公關、醫療諮詢或架構除錯——你幫別人解決的難題越大，口碑與回報越高。",
      "別因為不好意思談錢而把高價值解難變成免費義工，建立透明顧問費或專案報價能讓你的天賦長久運轉。",
      "越沉穩守信，越能在關鍵時刻成為客戶與團隊最放心的定海神針。",
    ],
    modernAction: "建立清晰的專業諮詢與危機解難報價體系，以口碑累積高信任客群。",
  },
  {
    ruleId: "DZ-18",
    sourceBook: "《斗數準繩》",
    title: "身宮落位辨後天轉向・中年重心遷移",
    starTags: ["身宮"],
    precedenceTier: "L2 顯著",
    originalVerse: "命宮定先天性情，身宮主中年後天歸宿；三五歲後宜參身宮星曜以定人生下半場主軸。",
    mitigationCondition: "若命身同宮則前後一貫，若命身異宮則三十五歲前後常迎來價值觀升級。",
    plainReadings: [
      "命宮像你出廠時的操作系統，身宮則是三十五歲後越來越鮮明的真實渴望——許多人在中年前後突然想換跑道，正是身宮開始接管方向盤。",
      "提早看懂身宮落點（事業、財帛、遷移、福德或夫妻），能幫你把人生下半場的資源提前配置在真正會讓你滿足的領域。",
      "順應身宮的後天轉向調整生活重心，往往會比死守年輕時的目標更省力且踏實。",
    ],
    modernAction: "將身宮對應領域納入五年中長期規劃，提早替人生下半場鋪路。",
  },
  {
    ruleId: "DZ-19",
    sourceBook: "《斗數發微論》",
    title: "大限四化引動原局・靜盤與動盤交會法則",
    starTags: ["大限", "四化"],
    precedenceTier: "L3 主導",
    originalVerse: "原局為體、大限為用、流年為應期；大限四化疊原局祿忌，方為十年真實高低樞紐。",
    mitigationCondition: "若流年單見小忌而大限走強祿，則屬短暫雜訊，不改十年向上主趨勢。",
    plainReadings: [
      "判讀流年切忌見樹不見林：十年大限決定這段時期的氣候是春夏還是秋冬，單一流年只是當年的晴雨變化。",
      "當大限與原局形成雙祿疊加時，即使流年偶有小波折，仍應大膽把握主升段；反之大限承壓時，流年順風則重在收斂套現。",
      "把決策尺度拉高到十年大限層級，能讓你少受短期雜訊干擾，踩準真正的人生大波段。",
    ],
    modernAction: "先定十年大限主基調（擴張／築底／防禦），再決定單一流年的進退幅度。",
  },
  {
    ruleId: "DZ-20",
    sourceBook: "《斗數骨髓賦補遺》",
    title: "三方四正通盤並觀・忌單宮斷吉凶",
    starTags: ["三方四正", "對宮"],
    precedenceTier: "L3 主導",
    originalVerse: "論命必合本宮、對宮與三合會照同參，單見一星吉凶便下斷語者，十斷九偏。",
    mitigationCondition: "對宮遷移之沖照力道常不亞於本宮，尤須留意空宮與暗合宮位連動。",
    plainReadings: [
      "紫微斗數最迷人也最嚴謹的地方在於「系統聯動」——事業看的不只是官祿宮，還要同時看命宮底氣、財帛回報與夫妻宮後援。",
      "單看一顆煞星或化忌就下定論極易誤判；把三方四正的支援資源一併算進來，往往能看見意想不到的解法與出口。",
      "用全局聯動視角規劃工作與生活，能幫你找到牽一髮動全身的最省力槓桿點。",
    ],
    modernAction: "評估重大人生選擇時，同步盤點自身精力、現金流、外部舞台與家庭後援四軸。",
  },
];

export function lookupDoushuGujiCanons(
  starNames: string[],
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
  modernAction: string;
}> {
  const starSet = new Set(starNames);
  const matched = ZIWEI_DOUSHU_GUJI_20_DB.filter((c) =>
    c.starTags.some((t) => starSet.has(t))
  );
  const pool = matched.length > 0 ? matched : ZIWEI_DOUSHU_GUJI_20_DB.slice(17);
  const selected: DoushuGujiCanonEntry[] = [];
  for (let i = 0; i < Math.min(maxCount, pool.length); i += 1) {
    const pick = pickDiversifiedVariant(seed, pool, i * 3 + 1);
    if (!selected.some((x) => x.ruleId === pick.ruleId)) {
      selected.push(pick);
    }
  }
  return selected.map((c, idx) => ({
    ruleId: c.ruleId,
    sourceBook: c.sourceBook,
    title: c.title,
    originalVerse: c.originalVerse,
    precedenceTier: c.precedenceTier,
    mitigationCondition: c.mitigationCondition,
    plainReading: pickDiversifiedVariant(`${seed}|${c.ruleId}`, c.plainReadings, idx),
    modernAction: c.modernAction,
  }));
}
