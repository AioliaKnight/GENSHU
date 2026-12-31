/**
 * 《斗數宣微》×《太微賦・例曰》×《諸星問答論》24 條實盤自動比對斷訣庫
 *
 * 補完既有 TW-01..20 與 DZ-01..20 之外的高價值實戰法則：
 * 涵蓋六合暗合宮（子丑/寅亥/卯戌/辰酉/巳申/午未）、祿逢沖破、馬遇空亡、絕處逢生、
 * 刑囚夾印、紫府／日月／雙祿／權科夾宮、科明祿暗、明祿暗祿與火鈴貪入廟爆發局等。
 *
 * Leaf data module (zero engine / component / app imports).
 */

import type { ZiWeiPalaceView } from "../types";
import { pickDeterministicVariant } from "./ziweiPalaceCanonDB";

/** 六合暗合地支對照表（《iztro》與傳統斗數一致：子丑合、寅亥合、卯戌合、辰酉合、巳申合、午未合） */
export const HIDDEN_BRANCH_PARTNER: Readonly<Record<string, string>> = {
  子: "丑",
  丑: "子",
  寅: "亥",
  亥: "寅",
  卯: "戌",
  戌: "卯",
  辰: "酉",
  酉: "辰",
  巳: "申",
  申: "巳",
  午: "未",
  未: "午",
};

export type XuanWeiSourceBook =
  | "《太微賦・例曰》"
  | "《斗數宣微》"
  | "《骨髓賦》"
  | "《諸星問答論》";

export type XuanWeiTone = "jade" | "gold" | "cinnabar" | "indigo";

export interface ZiWeiXuanWeiCanonEntry {
  ruleId: string; // XW-01..XW-24
  sourceBook: XuanWeiSourceBook;
  title: string;
  originalVerse: string;
  tone: XuanWeiTone;
  plainReadings: readonly [string, string, string];
  modernAction: string;
}

export interface MatchedXuanWeiCanon {
  entry: ZiWeiXuanWeiCanonEntry;
  palaceIndex: number;
  palaceName: string;
  palaceBranch: string;
  plainReading: string;
}

export const ZIWEI_XUANWEI_24_DB: readonly ZiWeiXuanWeiCanonEntry[] = [
  {
    ruleId: "XW-01",
    sourceBook: "《太微賦・例曰》",
    title: "祿逢沖破・宜穩收防折",
    originalVerse: "祿逢沖破，盛處藏機。",
    tone: "cinnabar",
    plainReadings: [
      "帳面機會與資源看似豐厚，卻因同軸見化忌或空劫牽動，容易在前段順暢後於細節或尾款出現波動。",
      "這個位置提醒你「看得見的紅利要懂得落袋」，一旦遇到條件過於樂觀的合作或加碼邀約，先核對風險條款。",
      "資源進來時同時伴隨耗損漏洞，把收益轉成定存、資產或制度防線，才能真正留下戰果。",
    ],
    modernAction: "採分批落袋與預留 20% 緩衝金原則，絕不在順境高點放大槓桿。",
  },
  {
    ruleId: "XW-02",
    sourceBook: "《太微賦・例曰》",
    title: "馬遇空亡・動中求質",
    originalVerse: "馬遇空亡，奔波少停。",
    tone: "indigo",
    plainReadings: [
      "天馬帶來強烈的移動與切換渴望，但遇空曜容易出現「忙了很多趟、真正累積下來的比例偏低」。",
      "放心奔跑，關鍵在於挑對方向再出發——把每次出差、跳槽或轉型都綁定一個具體可驗收的成果指標。",
      "減少無意義的重複移動，改用線上槓桿或精選高價值舞台，就能把白跑的耗損降到最低。",
    ],
    modernAction: "每次跨領域切換或遠行前先寫下唯一要達成的里程碑，達標才啟動下一步。",
  },
  {
    ruleId: "XW-03",
    sourceBook: "《太微賦・例曰》",
    title: "絕處逢生・轉機暗藏",
    originalVerse: "絕處逢生，花而不敗。",
    tone: "jade",
    plainReadings: [
      "即使此宮表面承載空劫或煞星磨練，因同時得長生／帝旺氣機或祿科解救，往往在看似卡死的時刻轉出新路。",
      "你越懂得在逆境中冷靜拆解問題，越容易比別人早一步看見別人忽略的破口與轉機。",
      "低谷意味著重新洗牌的起點，守住現金流與口碑就能等到貴人與新機會進場。",
    ],
    modernAction: "卡關時別急著全盤否定，先維持核心基本盤並向外尋求異業參謀。",
  },
  {
    ruleId: "XW-04",
    sourceBook: "《太微賦・例曰》",
    title: "星臨廟旺・再觀制化",
    originalVerse: "星臨廟旺，再觀生克之機。",
    tone: "jade",
    plainReadings: [
      "本宮主星亮度充沛且會照吉輔，整體底子紮實；只要維持理性節制與策略校準，優勢能長期穩定複利。",
      "好牌在手更要避免鬆懈，把廟旺帶來的順風資源沉澱成系統與口碑，能讓領先優勢拉得更開。",
      "此宮氣場明亮順暢，非常適合主動設定較具挑戰性的中長期目標去發揮天賦。",
    ],
    modernAction: "把順風期贏得的信任與資源沉澱為長期護城河或可複製流程。",
  },
  {
    ruleId: "XW-05",
    sourceBook: "《太微賦・例曰》",
    title: "蔭福聚會・危機可緩",
    originalVerse: "蔭福聚，不怕危機。",
    tone: "jade",
    plainReadings: [
      "天梁（蔭星）與天同（福星）在三方四正互相呼應，自帶極佳的緩衝韌性與遇難呈祥的長輩助力。",
      "當局勢進入高壓期時，保持從容判斷與善意人脈，往往會出現意想不到的解套方案。",
      "這種組合特別利於深耕助人、顧問、醫療教育與長週期信任型領域。",
    ],
    modernAction: "平時多維護良善口碑與資深導師關係，關鍵轉折點自然有援手。",
  },
  {
    ruleId: "XW-06",
    sourceBook: "《太微賦・例曰》",
    title: "輔弼夾宮・團隊托舉",
    originalVerse: "輔弼夾帝，貴人左右相扶。",
    tone: "jade",
    plainReadings: [
      "左右鄰宮分居左輔與右弼，代表這個領域天然容易獲得同儕協助、幕僚支援與流程補位。",
      "善用團隊分工比單打獨鬥有效率得多，只要方向說清楚，自然有人願意搭把手。",
      "周邊環境對你友善度高，適合建立長期合作班底與穩定協作機制。",
    ],
    modernAction: "主動練習授權與明確分工，讓輔弼的環境助力轉化為倍數產出。",
  },
  {
    ruleId: "XW-07",
    sourceBook: "《骨髓賦》",
    title: "昌曲夾宮・文名加乘",
    originalVerse: "夾昌夾曲，聲名清雅。",
    tone: "indigo",
    plainReadings: [
      "前後鄰宮由文昌與文曲夾持，替此宮注入極佳的表達感染力、書寫結構與文化美感。",
      "非常適合靠作品集、專業寫作、證照資格、簡報演說與內容品牌打開局面。",
      "只要把想法系統化輸出，外界對你專業度與品味的認同速度會明顯快人一步。",
    ],
    modernAction: "持續累積可公開展示的代表作品、文章或認證，讓才華產生長尾複利。",
  },
  {
    ruleId: "XW-08",
    sourceBook: "《斗數宣微》",
    title: "紫府夾宮・穩健護持",
    originalVerse: "紫府夾持，器局穩重有托。",
    tone: "gold",
    plainReadings: [
      "前後鄰宮分別坐鎮紫微與天府兩大尊星，像替這一宮裝上高規護欄，關鍵時刻常有體制或高層背書。",
      "行事只要講究信用與秩序，環境裡的正向資源會自然往你靠攏。",
      "這是一組利於長期坐大、穩健經營並建立高端信任門檻的保護結構。",
    ],
    modernAction: "多與高標準、重信用的團隊或體系結盟，善用正規平台放大影響力。",
  },
  {
    ruleId: "XW-09",
    sourceBook: "《骨髓賦》",
    title: "日月夾宮・明輝映照",
    originalVerse: "夾日夾月，光華相映。",
    tone: "gold",
    plainReadings: [
      "太陽與太陰在左右鄰宮拱夾，象徵陽剛開拓與陰柔細膩的雙重資源都在身側護持。",
      "適合同時兼顧對外能見度與內部精細營運，也能從跨性別、跨世代夥伴中獲得互補協助。",
      "若能把想法透明溝通並兼顧細節照顧，口碑與資源會同步抬升。",
    ],
    modernAction: "結合公開曝光與細膩服務兩張牌，打造剛柔並濟的長期影響力。",
  },
  {
    ruleId: "XW-10",
    sourceBook: "《骨髓賦》",
    title: "雙祿夾宮・資源充沛",
    originalVerse: "夾貴夾祿，資源厚實。",
    tone: "jade",
    plainReadings: [
      "前後鄰宮分持祿存與生年化祿，代表環境給出的物質條件、市場需求與現金流入口相當充沛。",
      "把握身邊已經成熟的管道與資源加以串聯，比從零硬闖省力許多。",
      "提醒自己在資源豐沛時仍維持帳目清楚，能把順勢紅利變成持久儲備。",
    ],
    modernAction: "盤點身邊既有資源與熟客需求，優先把最成熟的商業閉環做深做厚。",
  },
  {
    ruleId: "XW-11",
    sourceBook: "《骨髓賦》",
    title: "權科夾宮・名位雙立",
    originalVerse: "夾權夾科，名實相副。",
    tone: "gold",
    plainReadings: [
      "鄰宮由化權與化科相夾，兼具實質主導權力與良好專業聲譽的雙重背書。",
      "極適合爭取管理職、代表專案簽名權、公開評論席位或高含金量認證。",
      "只要兼顧專業品質與清晰立場，自然能坐穩具話語權的關鍵位置。",
    ],
    modernAction: "把執行成果整理成案例數據與專業方法論，主動爭取應有的職位與定價。",
  },
  {
    ruleId: "XW-12",
    sourceBook: "《太微賦・例曰》",
    title: "刑囚夾印・嚴守合規",
    originalVerse: "刑囚夾印，宜謹法度。",
    tone: "cinnabar",
    plainReadings: [
      "天相（印星）被擎羊與廉貞／化忌夾持，提醒這宮在承諾、擔保、合約與法規邊界上最怕一時情面妥協。",
      "遇到條文模糊、口頭承諾或灰色空間時，先按下暫停鍵並請專業第三人複核，就能完全避開風險。",
      "此處提醒你把「合規與留痕」當成保護自己信用的最高裝甲，事前多核對一遍就能避開麻煩。",
    ],
    modernAction: "所有重要合作與擔保必經書面審查與權責切割，拒絕口頭承諾或代簽風險。",
  },
  {
    ruleId: "XW-13",
    sourceBook: "《斗數宣微》",
    title: "科明祿暗・暗貴引流",
    originalVerse: "科明祿暗，暗合藏機。",
    tone: "jade",
    plainReadings: [
      "本宮有化科亮出專業名聲，六合暗合宮又暗藏祿存或化祿，形成「明處有口碑、暗處有資源」的雙軌結構。",
      "很多好機會不一定從公開競標來，而是透過老友轉介紹、私下邀約或跨界信任網默默成事。",
      "維持專業形象乾淨透明，暗處的貴人資源會在恰當時刻主動牽線。",
    ],
    modernAction: "重視口碑品質與私域信任關係，低調累積的實力會換來高質感合作。",
  },
  {
    ruleId: "XW-14",
    sourceBook: "《斗數宣微》",
    title: "明祿暗祿・雙線聚財",
    originalVerse: "明祿暗祿，厚積成源。",
    tone: "jade",
    plainReadings: [
      "本宮見祿氣，六合暗合宮又同藏祿星，代表此領域往往擁有「明暗雙線」的資源或收益來源。",
      "除了檯面上的主要管道外，副業、長尾授權或跨界夥伴也能帶來意想不到的穩定加分。",
      "把主業與第二曲線做好互補而非相互消耗，財富底盤會一年比一年穩。",
    ],
    modernAction: "在顧穩主線現金流的同時，有計畫地培育一條低維護的輔助收益管道。",
  },
  {
    ruleId: "XW-15",
    sourceBook: "《骨髓賦》",
    title: "火貪入廟・爆發突破",
    originalVerse: "貪狼火星居廟旺，勢如破竹。",
    tone: "gold",
    plainReadings: [
      "貪狼的商機敏銳度遇上廟旺火星的爆發速度，往往能在關鍵風口出現跳級式的成果突破。",
      "機會窗口通常來得又急又快，平時先磨好準備與作品，風一吹就能第一時間接住。",
      "記得爆發之後迅速切換到穩健落袋模式，切忌把所有成果再次梭哈追高。",
    ],
    modernAction: "平時儲備可快速上線的專案與彈藥；抓住紅利期後立即分批鎖住戰果。",
  },
  {
    ruleId: "XW-16",
    sourceBook: "《骨髓賦》",
    title: "鈴貪入廟・沉著突圍",
    originalVerse: "貪狼鈴星入廟，謀定而發。",
    tone: "gold",
    plainReadings: [
      "貪狼遇上廟旺鈴星，不像火星般張揚急促，而是屬於「暗中蓄勢、出手必中」的深度爆發結構。",
      "適合在需要長期籌劃、談判佈局與高專業門檻的賽道上，於對手鬆懈時一口氣拉開差距。",
      "耐心是你最被低估的資產，把情緒穩定維持到最後一刻就能收成最大份額。",
    ],
    modernAction: "採取「低調蓄能、精準發力」節奏，把關鍵突破資源集中到最有勝率的單一戰場。",
  },
  {
    ruleId: "XW-17",
    sourceBook: "《斗數宣微》",
    title: "擎羊四墓・剛化為權",
    originalVerse: "擎羊居四墓，剛勁成材。",
    tone: "gold",
    plainReadings: [
      "擎羊落在辰戌丑未四庫廟旺地，少了莽撞火氣，反而轉化成極強的抗壓紀律與專業狠勁。",
      "在高競爭、重執行力與高技術標準的領域裡，這股硬骨頭特質往往是脫穎而出的關鍵。",
      "把這股銳利集中到作品與問題上，而不是人際情緒衝突，戰果最可觀。",
    ],
    modernAction: "主動承接有明確標準與高技術門檻的挑戰，把銳氣鍛鍊成不可取代的硬實力。",
  },
  {
    ruleId: "XW-18",
    sourceBook: "《斗數宣微》",
    title: "日月照壁・家底漸厚",
    originalVerse: "日月照壁，田宅安明。",
    tone: "jade",
    plainReadings: [
      "太陽與太陰照臨田宅宮且無重忌破壞，象徵居家磁場明亮舒心，不動產與長線資產庫藏穩步增厚。",
      "選擇採光通透、環境開闊且生活機能完整的居所，對你的整體狀態與運勢都有直接加分。",
      "中長期資產配置只要重基本面與穩定現金流，時間拉長就能看見明顯複利。",
    ],
    modernAction: "重視居住空間的採光秩序與長期持有型資產配置，穩紮穩打厚植家底。",
  },
  {
    ruleId: "XW-19",
    sourceBook: "《斗數宣微》",
    title: "祿馬交馳・動中生財",
    originalVerse: "祿馬交馳，利於遠拓。",
    tone: "jade",
    plainReadings: [
      "祿星與天馬同宮或對照，代表資源與機會在「流動、跨界、遠行、外部市場」裡最容易被點燃。",
      "待在原地守舊反而容易感到受限；適度跨區合作、海外市場或切換新媒介常能打開財路。",
      "留意移動中的成本控管與時程安排，讓每一趟出發都能轉化為實際收穫。",
    ],
    modernAction: "積極拓展跨區、線上全球化或異業連動管道，在流動裡創造高附加價值。",
  },
  {
    ruleId: "XW-20",
    sourceBook: "《骨髓賦》",
    title: "巨日同輝・專業揚名",
    originalVerse: "巨日同輝，名聲遠達。",
    tone: "gold",
    plainReadings: [
      "廟旺太陽照亮巨門，把原本的疑問與思辨轉化為極具說服力的公開觀點與國際影響力。",
      "非常利於教學、演講、顧問諮詢、法律研究、媒體評論與跨國商務溝通。",
      "愈願意把自己的推理邏輯透明呈現出來，愈容易累積權威背書與長期信任。",
    ],
    modernAction: "把研究與實戰心得轉化為公開內容或演講，建立「先有名望、再來資源」的飛輪。",
  },
  {
    ruleId: "XW-21",
    sourceBook: "《骨髓賦》",
    title: "機月同梁・體系專長",
    originalVerse: "機月同梁，宜於策劃與制度。",
    tone: "indigo",
    plainReadings: [
      "天機、太陰、天同、天梁聚會三方四正，天生擅長在制度化組織、策略企劃、研究顧問與服務體系中穩步躍升。",
      "不靠激進賭一把取勝，而是憑精密邏輯、細膩體驗與穩定執行力成為團隊裡最不可或缺的核心。",
      "找到願意重視專業深度與長期累積的平台，你的職涯坡度會越走越穩。",
    ],
    modernAction: "選擇制度健全、重視方法論與長期複利的賽道，避免把精力消耗在混亂短線局。",
  },
  {
    ruleId: "XW-22",
    sourceBook: "《諸星問答論》",
    title: "府相朝垣・穩重食祿",
    originalVerse: "府相朝垣，厚實穩固。",
    tone: "jade",
    plainReadings: [
      "天府與天相分居三方拱照，兼具庫藏守成與協調平衡能力，極利於組織治理、專案營運與穩定高信用回報。",
      "在需要整合多方資源、維繫品牌信任度與風控把關的角色裡，表現尤其出眾。",
      "維持財務紀律與承諾透明，好運會隨資歷與信用一年年疊高。",
    ],
    modernAction: "深耕需要高度信任與跨部門協調的核心位置，以穩健交付建立個人金字招牌。",
  },
  {
    ruleId: "XW-23",
    sourceBook: "《骨髓賦》",
    title: "羊陀夾忌・留意擠壓",
    originalVerse: "羊陀夾忌，宜留餘裕。",
    tone: "cinnabar",
    plainReadings: [
      "本宮承載化忌，前後鄰宮又同時有擎羊與陀羅夾持，面對壓力時容易產生「進也卡、退也難」的拉扯感。",
      "越在這種時刻越要避開孤軍硬扛——先把問題拆小、暫緩重大押注，並主動尋求外部客觀視角。",
      "給自己預留退路、時間緩衝與流動預備金，壓力期過後自然海闊天空。",
    ],
    modernAction: "避免在緊繃期簽訂長期不可逆合約，維持高彈性與充足現金流緩衝。",
  },
  {
    ruleId: "XW-24",
    sourceBook: "《太微賦・例曰》",
    title: "空劫夾宮・輕資產破局",
    originalVerse: "夾空夾劫，重留白與創意。",
    tone: "indigo",
    plainReadings: [
      "前後鄰宮分居地空與地劫，代表這個領域不適合過度堆疊重資產或死守僵化舊公式。",
      "改走輕資產、創意知識、數位內容與高彈性合作模式，反而能把空劫的跳脫思維化為領先優勢。",
      "在投資與現金管理上保持紀律分帳，就能安心發揮獨一無二的洞察力。",
    ],
    modernAction: "優先採用低固定成本、高創意槓桿的執行模型，並將預備金與實驗資金嚴格分帳。",
  },
];

function collectNativeNames(p: ZiWeiPalaceView): Set<string> {
  const s = new Set<string>();
  for (const m of p.majorStars) {
    if (!m.borrowed) s.add(m.name);
  }
  for (const m of p.minorStars) s.add(m.name);
  for (const a of p.adjectiveStars) s.add(a);
  return s;
}

function collectSanFangNames(palaces: ZiWeiPalaceView[], p: ZiWeiPalaceView): Set<string> {
  const s = new Set<string>();
  for (const idx of p.sanFangIndices) {
    const sp = palaces[idx];
    if (!sp) continue;
    for (const n of collectNativeNames(sp)) s.add(n);
  }
  return s;
}

function hasMutagen(p: ZiWeiPalaceView, target: "祿" | "權" | "科" | "忌"): boolean {
  return (
    p.majorStars.some((s) => !s.borrowed && s.mutagen === target) ||
    p.minorStars.some((s) => s.mutagen === target)
  );
}

/** 找出指定宮位的六合暗合宮（子↔丑、寅↔亥、卯↔戌、辰↔酉、巳↔申、午↔未） */
export function findHiddenPartnerPalace(
  palaces: ZiWeiPalaceView[],
  palaceIndex: number
): ZiWeiPalaceView | null {
  const self = palaces[palaceIndex];
  if (!self) return null;
  const partnerBranch = HIDDEN_BRANCH_PARTNER[self.earthlyBranch];
  if (!partnerBranch) return null;
  return palaces.find((p) => p.earthlyBranch === partnerBranch) ?? null;
}

const RULE_BY_ID = new Map(ZIWEI_XUANWEI_24_DB.map((e) => [e.ruleId, e]));

/**
 * 決定性檢索單一宮位或全盤命中的《斗數宣微／太微賦例曰》24 條經典斷訣。
 * 傳入 `palaceIndex` 則僅檢查該宮；省略則掃描全盤十二宮並去重保留最具代表性之宮位。
 */
export function matchZiWeiXuanWeiCanons(
  palaces: ZiWeiPalaceView[],
  palaceIndex?: number
): MatchedXuanWeiCanon[] {
  if (palaces.length !== 12) return [];

  const targetIndices =
    typeof palaceIndex === "number" && palaceIndex >= 0 && palaceIndex < 12
      ? [palaceIndex]
      : palaces.map((_, idx) => idx);

  const hits: MatchedXuanWeiCanon[] = [];
  const seenGlobalRule = new Set<string>();

  const pushHit = (ruleId: string, p: ZiWeiPalaceView) => {
    const entry = RULE_BY_ID.get(ruleId);
    if (!entry) return;
    if (typeof palaceIndex !== "number" && seenGlobalRule.has(ruleId)) return;
    seenGlobalRule.add(ruleId);
    const seed = `${ruleId}:${p.name}:${p.heavenlyStem}${p.earthlyBranch}`;
    hits.push({
      entry,
      palaceIndex: p.index,
      palaceName: p.name.endsWith("宮") ? p.name : `${p.name}宮`,
      palaceBranch: p.earthlyBranch,
      plainReading: pickDeterministicVariant(seed, entry.plainReadings),
    });
  };

  for (const idx of targetIndices) {
    const p = palaces[idx];
    const opp = palaces[(idx + 6) % 12];
    const prevP = palaces[(idx + 11) % 12];
    const nextP = palaces[(idx + 1) % 12];
    const hidden = findHiddenPartnerPalace(palaces, idx);

    const selfNames = collectNativeNames(p);
    const oppNames = opp ? collectNativeNames(opp) : new Set<string>();
    const sfNames = collectSanFangNames(palaces, p);
    const prevNames = prevP ? collectNativeNames(prevP) : new Set<string>();
    const nextNames = nextP ? collectNativeNames(nextP) : new Set<string>();
    const hiddenNames = hidden ? collectNativeNames(hidden) : new Set<string>();

    const hasClampPair = (a: string, b: string) =>
      (prevNames.has(a) && nextNames.has(b)) || (prevNames.has(b) && nextNames.has(a));

    const selfHasLu = selfNames.has("祿存") || hasMutagen(p, "祿");
    const selfHasJi = hasMutagen(p, "忌");
    const selfHasKe = hasMutagen(p, "科");
    const oppHasJi = opp ? hasMutagen(opp, "忌") : false;
    const selfHasKongJie = selfNames.has("地空") || selfNames.has("地劫");
    const hiddenHasLu = hidden
      ? hiddenNames.has("祿存") || hasMutagen(hidden, "祿")
      : false;
    const isFourGrave = "辰戌丑未".includes(p.earthlyBranch);

    if (selfHasLu && (selfHasJi || oppHasJi || selfHasKongJie)) pushHit("XW-01", p);
    if (
      selfNames.has("天馬") &&
      (selfHasKongJie || selfNames.has("截空") || selfNames.has("旬空") || selfNames.has("天空"))
    ) {
      pushHit("XW-02", p);
    }
    if (
      (selfHasKongJie || selfNames.has("擎羊") || selfNames.has("陀羅")) &&
      (p.changsheng12 === "長生" ||
        p.changsheng12 === "帝旺" ||
        selfHasLu ||
        selfNames.has("解神") ||
        selfNames.has("天梁"))
    ) {
      pushHit("XW-03", p);
    }
    const nativeBrightMajor = p.majorStars.some(
      (s) => !s.borrowed && (s.brightness === "廟" || s.brightness === "旺")
    );
    const hasHeavyMalefic = ["擎羊", "陀羅", "火星", "鈴星"].filter((m) => selfNames.has(m)).length >= 2;
    const sfHasBenefic = ["左輔", "右弼", "文昌", "文曲", "天魁", "天鉞"].some((b) => sfNames.has(b));
    if (nativeBrightMajor && sfHasBenefic && !hasHeavyMalefic && !selfHasJi) {
      pushHit("XW-04", p);
    }
    if (sfNames.has("天梁") && sfNames.has("天同")) pushHit("XW-05", p);

    if (hasClampPair("左輔", "右弼")) pushHit("XW-06", p);
    if (hasClampPair("文昌", "文曲")) pushHit("XW-07", p);
    if (hasClampPair("紫微", "天府")) pushHit("XW-08", p);
    if (hasClampPair("太陽", "太陰")) pushHit("XW-09", p);
    const prevHasLu = prevP ? prevNames.has("祿存") || hasMutagen(prevP, "祿") : false;
    const nextHasLu = nextP ? nextNames.has("祿存") || hasMutagen(nextP, "祿") : false;
    if (prevHasLu && nextHasLu) pushHit("XW-10", p);
    const prevHasQuan = prevP ? hasMutagen(prevP, "權") : false;
    const nextHasQuan = nextP ? hasMutagen(nextP, "權") : false;
    const prevHasKe = prevP ? hasMutagen(prevP, "科") : false;
    const nextHasKe = nextP ? hasMutagen(nextP, "科") : false;
    if ((prevHasQuan && nextHasKe) || (prevHasKe && nextHasQuan)) pushHit("XW-11", p);
    if (
      selfNames.has("天相") &&
      ((prevNames.has("擎羊") && (nextNames.has("廉貞") || (nextP && hasMutagen(nextP, "忌")))) ||
        (nextNames.has("擎羊") && (prevNames.has("廉貞") || (prevP && hasMutagen(prevP, "忌")))))
    ) {
      pushHit("XW-12", p);
    }

    if (selfHasKe && hiddenHasLu) pushHit("XW-13", p);
    if (selfHasLu && hiddenHasLu) pushHit("XW-14", p);

    if (selfNames.has("貪狼") || sfNames.has("貪狼")) {
      const fireBright = palaces.some(
        (sp) =>
          p.sanFangIndices.includes(sp.index) &&
          sp.minorStars.some(
            (ms) => ms.name === "火星" && (ms.brightness === "廟" || ms.brightness === "旺")
          )
      );
      const bellBright = palaces.some(
        (sp) =>
          p.sanFangIndices.includes(sp.index) &&
          sp.minorStars.some(
            (ms) => ms.name === "鈴星" && (ms.brightness === "廟" || ms.brightness === "旺")
          )
      );
      if (fireBright && selfNames.has("貪狼")) pushHit("XW-15", p);
      if (bellBright && selfNames.has("貪狼")) pushHit("XW-16", p);
    }

    if (selfNames.has("擎羊") && isFourGrave) pushHit("XW-17", p);
    if (
      p.name.includes("田宅") &&
      sfNames.has("太陽") &&
      sfNames.has("太陰") &&
      !selfHasJi
    ) {
      pushHit("XW-18", p);
    }
    if (
      (selfHasLu && (selfNames.has("天馬") || oppNames.has("天馬"))) ||
      (selfNames.has("天馬") && opp && (oppNames.has("祿存") || hasMutagen(opp, "祿")))
    ) {
      pushHit("XW-19", p);
    }
    const sunBrightHereOrOpp =
      p.majorStars.some(
        (s) => !s.borrowed && s.name === "太陽" && (s.brightness === "廟" || s.brightness === "旺")
      ) ||
      opp?.majorStars.some(
        (s) => !s.borrowed && s.name === "太陽" && (s.brightness === "廟" || s.brightness === "旺")
      );
    if (sunBrightHereOrOpp && (selfNames.has("巨門") || oppNames.has("巨門"))) {
      pushHit("XW-20", p);
    }
    if (
      sfNames.has("天機") &&
      sfNames.has("太陰") &&
      sfNames.has("天同") &&
      sfNames.has("天梁")
    ) {
      pushHit("XW-21", p);
    }
    if (
      (p.name.includes("命") || p.name.includes("官祿") || p.name.includes("財帛")) &&
      sfNames.has("天府") &&
      sfNames.has("天相")
    ) {
      pushHit("XW-22", p);
    }
    if (selfHasJi && hasClampPair("擎羊", "陀羅")) pushHit("XW-23", p);
    if (hasClampPair("地空", "地劫")) pushHit("XW-24", p);
  }

  return hits;
}
