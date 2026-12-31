import type { ElementName } from "../types";
import { fnv1a32 } from "../utils/mathCore";

/**
 * GENSHU · 玄樞 — 三層時間縱深敘事知識庫（第 64 座典藏資料庫・v2 擴充版）
 *
 * 將「本命底盤（先天根骨）」×「十年大運（階段舞台）」×「當下流年（今年考題）」
 * 疊加為 8 套具時間縱深的連貫生命故事線，每套配備 3 組破題引語、3 組跨年策略與
 * 多變體分層敘事結構，徹底消除千篇一律的套版感。
 * 恪守零對比句模板循環、零表情符號。
 */

export type TemporalArcId =
  | "DOUBLE_WIND_DRAGON"
  | "TIGER_IN_SHALLOWS"
  | "RIDING_THE_TIDE"
  | "ACTIVE_TRACK_SHIFT"
  | "DEEP_ROOT_BREAKTHROUGH"
  | "DEEP_WATER_FORTRESS"
  | "COILED_SPRING_WAIT"
  | "STEADY_COMPOUND_ANCHOR";

export interface TemporalLayerNarrative {
  arcId: TemporalArcId;
  arcTitle: string;
  arcTag: string;
  horizonSummary: string;
  layers: {
    layer: "本命底色" | "十年大運" | "當下流年";
    label: string;
    statusTone: "jade" | "gold" | "indigo" | "cinnabar";
    narrative: string;
  }[];
  multiYearStrategy: string;
}

interface TemporalArcTemplate {
  arcTitle: string;
  arcTag: string;
  horizonLeads: string[];
  strategies: string[];
}

const TEMPORAL_ARC_DB: Record<TemporalArcId, TemporalArcTemplate> = {
  DOUBLE_WIND_DRAGON: {
    arcTitle: "雙喜乘龍局・天時地利人和齊聚",
    arcTag: "大運喜用 × 流年順風",
    horizonLeads: [
      "你的先天底子紮實，此刻又正好步入喜用大運與順風流年的雙重疊加段，屬於人生中相當難得的加速窗口。",
      "本命實力、十年舞台與今年風向難得站在同一條線上，許多過去要花雙倍力氣的事，今年都能順水推舟。",
      "你正走在一段順勢抬升的黃金重疊期——外在舞台夠寬、自身狀態也穩，非常適合把格局往上拉高一階。",
      "這像騎單車遇上下坡加順風，踩兩下就滑出老遠——趁體力與路況都剛好，挑條想跑遠的大馬路上去。",
      "大環境給力、你自己準備得也夠久，今年很適合把放在心裡一兩年的計畫正式推到陽光下。",
      "過去那些默默練功的日子正在集中兌現，今年每往前跨一步，回響都會比平時清脆很多。",
    ],
    strategies: [
      "這三年切忌過度保守或只忙著處理零碎小事，把心力集中押在最能定錨未來十年高度的代表作與核心資產；同時每半年固定鎖盈一次，把好運真正存成自己的永久底盤。",
      "趁這波難得的順風雙重奏，大膽爭取更高層級的舞台、談薪或核心資產佈局；賺到的資源記得定期落袋沉澱，讓這三年的跳躍成為往後十年的起跑線。",
      "把目光放遠到未來三年，挑出一兩件「做成就能徹底改寫身價」的關鍵戰役全力投入，並替成果建立穩妥的財務與口碑留存機制。",
      "順風時最容易不小心把油門踩到忘記存錢——每收成一筆不錯的回報，順手撥進另一個不容易隨手花掉的存摺裡，好運才會真的留在家裡。",
      "別只忙著接零散外快，把好運氣拿去換更有分量的代表作、好夥伴與長約，等未來遇到小逆風時底盤會厚得讓人安心。",
      "趁舞台敞開大方開價與亮相，但重要條款仍要白紙黑字簽好，把現在的順勢轉成能吃好幾年的口碑護城河。",
    ],
  },
  TIGER_IN_SHALLOWS: {
    arcTitle: "猛虎遇淺灘・強底盤逢流年考驗",
    arcTag: "本命強勢 × 流年承壓",
    horizonLeads: [
      "你的先天實力上限相當突出，只是今年外在環境水淺石多、回饋週期拉長，屬於短暫的階段過渡。",
      "底盤很強、今年卻偶有施展不開的感覺，主因在於流年節奏偏慢、外在阻力偏高，絕非你自身能力見頂。",
      "就像身手矯健的跑者遇上逆風坡道，今年的考驗在於耐性與配速——實力完全在線，只是需要多等半拍讓風向轉回。",
      "這段時間像好車開進市區塞車，不是引擎壞了，只是前面紅燈有點密，硬按喇叭只會耗掉油箱跟好心情。",
      "手上的真本事並沒有縮水，只是今年市場與環境的回應比往年慢半拍，多留點緩衝比急著證明自己划算。",
      "像潮水暫時退到腳踝，大船先停港擦亮甲板，等下一波漲潮自然就能順順利利起航。",
    ],
    strategies: [
      "千萬別因為單一年份的推進阻力就懷疑自身定位或衝動放棄累積多年的跑道；把今年當作擦亮武器、守住現金與修整步調的蓄力窗，等流年一轉暖，反彈力道會立刻顯現。",
      "今年把重心放在「不自亂陣腳、不輕易認輸」：保留充足現金與健康體力，低調把核心作品打磨得更無懈可擊，明年外在阻力退去時你會跑得比誰都快。",
      "用長線眼光看待眼前的慢節奏，把今年當成替自己升級內功與篩選真盟友的黃金整理期，熬過這段淺灘就會迎來深水大局。",
      "先收起急著翻盤的念頭，把日常現金安全墊補滿、作息調穩，利用環境安靜的時段悄悄把作品集與流程修好。",
      "遇上卡關別用高槓桿或情緒決定去硬撞，穩穩守住核心收入，留好備案跟好體力就是今年最漂亮的防禦得分。",
      "趁今年速度慢下來，順便檢視身邊誰在真幫忙、誰在耗電量，整理好清單後明年加速特別輕盈。",
    ],
  },
  RIDING_THE_TIDE: {
    arcTitle: "順風借勢局・大運流年雙向抬升",
    arcTag: "大勢抬轎 × 乘風變現",
    horizonLeads: [
      "大運舞台與流年氣流正在替你大幅降低前進阻力，許多原本需要加倍努力才推得動的合作與機會，今年會出現明顯的借力效果。",
      "外在時勢正穩穩托著你往前走，今年不用事事獨自苦撐，懂得借重好平台與好夥伴的力量，成果會放大許多。",
      "十年主軸與今年節奏同頻上揚，這是一段能讓努力快速被看見、也特別容易遇見貴人牽線的順風期。",
      "就像搭上手扶梯再自己多走兩階，前進速度比平常輕鬆一倍——記得把省下來的力氣拿去挑更好的目的地。",
      "大環境與個人節奏站到同一邊，很多原本卡很久的對話或案子，今年會意外找到順口的切入點。",
      "外在幫忙的風正在吹，主動站出來伸手接球，比安靜等在角落期待別人發現划算太多。",
    ],
    strategies: [
      "趁順風期積極爭取更高層級的平台、客戶與專業頭銜，同時保持清醒：把大勢帶來的流量與收入，有意識地轉化為可複製的方法、人脈信用與穩健資產。",
      "這三年很適合主動靠攏成長中的團隊與趨勢領域，順勢放大個人影響力；每次獲得好回報後記得撥出一部分存進長期底倉，讓好運留下實質痕跡。",
      "把握外在阻力最小的時間窗大膽升級生活與事業定位，同時保留一份謙遜與複盤習慣，把順風期跑成真正的長期實力。",
      "主動把自己的拿手項目端出來聊合作，賺到的現金記得先分一塊放進緊急備用金，走得快也走得安心。",
      "借好平台的力道把代表作推出去，每次順利結案都順手沉澱成案例與口碑，未來就算風小一點照樣吃得開。",
      "這幾年多靠近願意互相抬轎的實力派夥伴，省下單打獨鬥的摩擦成本，成長會穩健又漂亮。",
    ],
  },
  ACTIVE_TRACK_SHIFT: {
    arcTitle: "主動換軌窗・大運交會觸發結構升級",
    arcTag: "轉折重組 × 主動破局",
    horizonLeads: [
      "你正處於舊模式逐漸飽和、新舞台尚未完全定型的交界帶；流年帶來的變數與摩擦，實質上是在催促你完成一次關鍵的賽道或角色升級。",
      "眼前的變動感像是一扇正在重新打開的門——舊習慣已經有點卡手，正好提醒你主動調整方向，替下一階段換上更合身的跑道。",
      "大運與流年交會出明確的轉折訊號，與其等環境推著你改變，不如趁現在還有餘裕，親手設計下一個三年想站的位置。",
      "像衣服穿了五年開始覺得肩膀緊了，不是你變差，而是長大了——提前量好新尺寸，換起來才體面又從容。",
      "這是一段換檔的交叉路口，偶爾覺得有點搖晃很正常，把方向盤握穩、先看清楚下一個出口路標最重要。",
      "舊跑道的紅利漸漸變薄，今年冒出來的新變數其實是在替你提前預告下一張更寬廣的座位。",
    ],
    strategies: [
      "採取「70% 穩住基本盤 ＋ 30% 主動測試新方向」的雙軌切換法，在順風月份用小規模真實案例驗證新跑道，既安全又能順利完成升級。",
      "未來兩三年是重新定義角色與收入結構的關鍵期：先盤點哪些舊承諾已經不再帶來成長，分階段汰舊換新，把力氣逐步移到更有前景的新位置。",
      "別一次把舊橋全部拆掉，用漸進實驗的方式試探新領域、累積第一批真實口碑與現金流，等新跑道站穩再優雅轉身。",
      "把大轉型拆成三個月一小段：先用業餘時間試跑新方向、拿到前三位肯定，再慢慢加重比例，睡得安穩又能往前跳。",
      "先清掉兩件早就食之無味的老義務，替新機會騰出時間跟桌面，轉軌自然水到渠成。",
      "準備好至少六個月生活備用金再談大幅度換跑道，手裡有傘，走過變天區間心裡就不慌。",
    ],
  },
  DEEP_ROOT_BREAKTHROUGH: {
    arcTitle: "厚積破繭局・歷練大運逢順風亮點",
    arcTag: "歷練蓄勢 × 流年破口",
    horizonLeads: [
      "這十年大運本就偏重實力淬鍊與基本功打磨，而今年流年恰好開出一道順風亮點窗，讓你過去幾年默默累積的實力有機會集中變現。",
      "在一段扎實練功的十年階段裡，今年難得迎來一陣清爽順風，很適合把籌備已久的想法端上檯面、拿下關鍵成果。",
      "過去幾年你吃過的苦與磨出的細功夫，終於在今年等到一個能發光收割的破口，千萬別因為習慣低調而錯過出手機會。",
      "像長跑途中難得遇到一片陰涼好天氣，你前面累積的耐力剛好在此刻派上用場，大膽把配速拉高一點吧。",
      "這幾年你都在低頭磨工具，今年終於等來一塊順手的好舞台，拿出代表作讓市場看看你的真實含金量。",
      "雖然整體十年節奏不算輕鬆，但今年開出的這道亮點窗很值錢，抓準了就能一舉拉開身價差距。",
    ],
    strategies: [
      "把今年當成這步大運裡最關鍵的階段收割與卡位年，果斷推出籌備已久的專案、談薪或轉型計畫，並趁勢把成果鎖進長期合約或穩健底倉。",
      "趁今年難得的好風向，主動爭取應得的回報與認可；同時保留你一貫的務實紀律，把這波亮點戰果轉成往後幾年的安全護城河。",
      "把最精華的精力壓在今年的順風月份集中出擊，拿下實質里程碑後再穩健收口，這一年會成為這步大運裡最亮眼的轉折點。",
      "別再謙虛等別人發掘——挑今年狀態最穩的月份主動提方案、談報價，並順手存下一半成果當底氣。",
      "把過去幾年的經驗打包成一個清楚的作品或服務一次端出來，讓大家記得你的招牌，比散彈打鳥有效多了。",
      "順勢收割戰果後記得適時見好就收、穩住帳面現金，這樣即使明年回到常規節奏你照樣握有主動權。",
    ],
  },
  DEEP_WATER_FORTRESS: {
    arcTitle: "深水築牆局・大運流年雙重壓力測試",
    arcTag: "雙重承壓 × 守本為贏",
    horizonLeads: [
      "當前大運與流年同時帶有較高的考驗與變數，外在環境容錯率偏低；這段時期真正的勝負點在於守住底盤、零致命失誤、養好身心。",
      "外在風浪與瑣事密度都偏高，這段時間最聰明的做法是收斂戰線、保護核心資源，安穩穿過壓力區就是最大的勝利。",
      "十年主軸與今年流年都在考驗你的耐壓與風控力，放慢盲目擴張的腳步、把基本盤顧得滴水不漏，反能替未來留下最乾淨的起點。",
      "就像外面突然下起大雨，最划算的決定是先收好衣服、把傘檢查妥當，等雨小了再優雅出門，沒必要跟天氣賭氣。",
      "這段期間容錯空間變小，把力氣留在最穩的主業、存摺與睡眠上，少冒不必要的險就已經跑贏一大半人。",
      "把這當成一段考驗耐心的山路緩行：不搶快超車、不輕易換胎，穩穩把車開進下一段平地就算滿分。",
    ],
    strategies: [
      "先替急用金與日常開銷劃出防火牆，暫停不必要的高風險投入與口頭合夥；把省下的精力拿去養好睡眠與磨亮一項帶著走的硬技能，穿過壓力區就是贏家。",
      "把這兩三年當成「保本、練功、顧健康」的深潛期：守好穩定現金來源、遠離模糊不清的人情債，只要核心本金與心態完好，風浪退去後你會站得比誰都穩。",
      "以防守代替硬拚，替所有重大支出與承諾設定冷靜期；把時間還給睡眠、運動與真正信任的家人朋友，安穩過關就是高分。",
      "先把「一定會扣的帳」與「能先緩的衝動消費」切開分放，遇到要你馬上簽字掏錢的機會一律先說「明天再回」。",
      "少接耗神又沒明確條件的外務，多留幾個準時下班、好好吃飯睡覺的夜晚，狀態穩住比什麼策略都管用。",
      "把精力放在低成本又能累積的習慣上（整理技能、清帳本、規律運動），等天晴那天你的底盤會乾淨又結實。",
    ],
  },
  COILED_SPRING_WAIT: {
    arcTitle: "蓄勢待發窗・喜用大運中的短暫換氣",
    arcTag: "長線看多 × 今年換氣",
    horizonLeads: [
      "從十年大運來看你仍走在對的上行軌道上，今年流年屬於多頭趨勢裡的短暫回檔與換氣整理，正好讓過熱的節奏重新校準。",
      "大方向依然對你非常有利，今年只是長跑途中的補水站——暫時降速整理裝備，是為了下一段跑得更遠更穩。",
      "十年舞台的順風並沒有消失，今年流年只是提醒你先整理前一段衝刺留下的細節與帳目，把節奏調勻再出發。",
      "像長途開車進休息站喝口水、順便檢查胎壓，並不是迷路了，反而讓你接下來的路開得更舒服。",
      "底下的十年趨勢依然站在你這邊，今年這一點起伏只是把之前太急的步調拉回剛好喘口氣的舒適速。",
      "別把一個月的陰天當成整年沒夏天——今年趁機修整裝備與流程，下一波晴天你跑起來最輕鬆。",
    ],
    strategies: [
      "用長線大運的視角看待今年的波動，不必因短期降速而自亂陣腳；利用今年梳理流程、優化收支結構與補足現金安全墊，準備迎接下一個加速年度。",
      "把今年當成上行週期裡的「中場復盤」：留下真正帶來高回報的核心項目、淘汰耗損品，明年風勢再起時你會更輕盈。",
      "保持對長線方向的信心，同時尊重今年的整理節奏——少衝動加碼、多照顧身心與細節，很快就會迎來下一波加速段。",
      "把去年衝刺時沒時間處理的雜帳、舊文件與體力缺口一次補齊，像整理好桌面一樣迎戰下一段順風。",
      "不用為了證明沒掉隊而硬接爛單子，留點現金彈性與安靜時間，把真正有興趣的好機會留在後頭。",
      "定期回頭看自己過去三年的進步軌跡，安住節奏、微調方向，長線軌道依舊亮晶晶。",
    ],
  },
  STEADY_COMPOUND_ANCHOR: {
    arcTitle: "穩健定錨期・三層平和的複利長跑",
    arcTag: "三層平和 × 穩步複利",
    horizonLeads: [
      "本命、大運與流年之間沒有劇烈衝撞，整體氣場平和有序；少了戲劇化的外部推力，也少了突如其來的耗損，主動權幾乎全握在你自己的紀律裡。",
      "這是一段難得安穩清朗的時間窗口——沒有大風大浪干擾判斷，你想把生活與事業打磨成什麼樣子，幾乎全看自己的節奏安排。",
      "三層時間軸平順相接，給你留出了充足的餘裕去深耕專業、整理財務與享受日常，安靜而踏實地把差距拉開。",
      "像天氣溫和不熱不冷的週六早晨，沒有緊急推播吵你，正好慢慢把想養的好習慣一格一格蓋起來。",
      "外在沒大驚喜也沒有大雷雨，這代表你的生活手感非常穩，做什麼累積都特別紮實不會白費。",
      "平和年份最像自動存錢的複利存摺，每天多存一點專業與好睡眠，年底打開會發現比想像中豐盛很多。",
    ],
    strategies: [
      "平穩年份最能拉開長期差距——建立每週固定的核心產出、儲蓄習慣與人脈深耕節律，讓複利效應在安靜無聲中把你推向下一個層級。",
      "把握沒有外在干擾的清爽年份，替自己養成兩三個能受用十年的好習慣（如固定運動、理財紀律與持續學習），回報會越滾越大。",
      "穩穩推進既定目標，同時把生活品質、健康與重要關係顧好；這種從容可控的步調，正是長期贏家最珍惜的狀態。",
      "挑一件平常總被忙亂擠掉的長期事（學語言、存底倉、整理作品集），排進每週固定時段慢慢澆灌。",
      "不必為了追求刺激硬找新戰線，把既有的好關係與好客戶照顧得更貼心，回頭率會讓你安穩又驚喜。",
      "今年最划算的投資是把作息與收支自動化，省下來的腦力直接拿去享受生活與慢慢打磨代表作。",
    ],
  },
};

function pickSeeded<T>(items: T[], seed: number, offset: number): T {
  return items[(seed + offset) % items.length];
}

export function composeTemporalLayerSynthesis(params: {
  dayMasterLabel: string;
  patternName: string;
  ziweiPattern: string;
  overallScore: number;
  currentDaYunGanZhi: string;
  currentDaYunAgeRange: string;
  daYunFavorability: string;
  targetYear: number;
  annualGZ: string;
  annualGanTenGod: string;
  annualScore: number;
  isJiYear: boolean;
  hasNatalClash: boolean;
  primaryXi: ElementName;
}): TemporalLayerNarrative {
  const strongNatal = params.overallScore >= 72;
  const goodDaYun = params.daYunFavorability === "喜用";
  const goodYear = !params.isJiYear && params.annualScore >= 68;
  const toughYear = params.isJiYear || params.annualScore < 58;

  let arcId: TemporalArcId;
  if (goodDaYun && goodYear && strongNatal) {
    arcId = "DOUBLE_WIND_DRAGON";
  } else if (goodDaYun && goodYear) {
    arcId = "RIDING_THE_TIDE";
  } else if (goodDaYun && toughYear) {
    arcId = "COILED_SPRING_WAIT";
  } else if (!goodDaYun && goodYear) {
    arcId = "DEEP_ROOT_BREAKTHROUGH";
  } else if (params.hasNatalClash && !toughYear) {
    arcId = "ACTIVE_TRACK_SHIFT";
  } else if (strongNatal && toughYear) {
    arcId = "TIGER_IN_SHALLOWS";
  } else if (!goodDaYun && toughYear) {
    arcId = "DEEP_WATER_FORTRESS";
  } else {
    arcId = "STEADY_COMPOUND_ANCHOR";
  }

  const tpl = TEMPORAL_ARC_DB[arcId];
  const seed = fnv1a32(
    `${params.dayMasterLabel}|${params.patternName}|${params.ziweiPattern}|${params.overallScore}|${params.currentDaYunGanZhi}|${params.targetYear}|${params.annualGZ}|${params.annualScore}|${params.primaryXi}`
  );

  const horizonLead = pickSeeded(tpl.horizonLeads, seed, 0);
  const strategy = pickSeeded(tpl.strategies, seed, 1);

  const horizonClosers = [
    `以【${params.dayMasterLabel}・${params.patternName}】為底色，正行【${params.currentDaYunGanZhi}】大運（${params.currentDaYunAgeRange}），交會 ${params.targetYear}【${params.annualGZ}・${params.annualGanTenGod}】流年，主軸順著喜用【${params.primaryXi}】節奏走最省力。`,
    `在【${params.currentDaYunGanZhi}】十年大運（${params.currentDaYunAgeRange}）與 ${params.targetYear}【${params.annualGZ}】流年的交點上，【${params.dayMasterLabel}・${params.patternName}】的本命特質遇上【${params.annualGanTenGod}】課題，緊扣喜用【${params.primaryXi}】最能發揮優勢。`,
    `拉長到【${params.currentDaYunGanZhi}】大運（${params.currentDaYunAgeRange}）來看，今年 ${params.targetYear}（${params.annualGZ}・${params.annualGanTenGod}）正好替【${params.dayMasterLabel}・${params.patternName}】打開新的節奏調整窗，順應喜用【${params.primaryXi}】即可從容應對。`,
    `把【${params.dayMasterLabel}】放回【${params.currentDaYunGanZhi}】這十年（${params.currentDaYunAgeRange}），${params.targetYear} 年的【${params.annualGanTenGod}】課題比較像季節轉換，跟著喜用【${params.primaryXi}】安排進退即可。`,
    `【${params.patternName}】遇上 ${params.targetYear}【${params.annualGZ}】，不必一次改寫人生；先在【${params.currentDaYunGanZhi}】大運的舞台上，把喜用【${params.primaryXi}】做成一件可交付的事。`,
    `十年主軸仍是【${params.currentDaYunGanZhi}】（${params.currentDaYunAgeRange}），今年 ${params.annualGZ} 只是其中一格。${params.dayMasterLabel}日主把力氣留給喜用【${params.primaryXi}】，年底會比較踏實。`,
    `讀這段時間縱深，先記大運【${params.currentDaYunGanZhi}】，再記流年【${params.annualGZ}・${params.annualGanTenGod}】。${params.patternName}的優勢要靠喜用【${params.primaryXi}】才能落地。`,
    `${params.targetYear} 年並沒有脫離【${params.currentDaYunGanZhi}】大運（${params.currentDaYunAgeRange}）。對【${params.dayMasterLabel}・${params.patternName}】而言，順喜用【${params.primaryXi}】比追逐短期熱鬧更穩。`,
    `若把人生看成三層：本命【${params.patternName}】、大運【${params.currentDaYunGanZhi}】、流年【${params.annualGZ}】。今年先處理【${params.annualGanTenGod}】帶來的具體功課，並以喜用【${params.primaryXi}】當指南。`,
    `【${params.currentDaYunGanZhi}】大運走到 ${params.currentDaYunAgeRange}，交會 ${params.targetYear} 的【${params.annualGZ}】。${params.dayMasterLabel}不必與整年對撞，抓住喜用【${params.primaryXi}】的窗口就夠。`,
    `這一年的收尾很單純：大運仍由【${params.currentDaYunGanZhi}】定調，流年【${params.annualGZ}】提出【${params.annualGanTenGod}】考題，${params.patternName}用喜用【${params.primaryXi}】作答。`,
    `把視野從單月拉回【${params.currentDaYunGanZhi}】十年與 ${params.targetYear}【${params.annualGZ}】的交會。${params.dayMasterLabel}・${params.patternName}只要守住喜用【${params.primaryXi}】，節奏就不容易散。`,
    `時間縱深的最後一句：你仍走在【${params.currentDaYunGanZhi}】（${params.currentDaYunAgeRange}），今年 ${params.annualGZ} 帶來【${params.annualGanTenGod}】。${params.dayMasterLabel}把日常對準喜用【${params.primaryXi}】，就是最省力的走法。`,
  ];

  const natalNarratives = strongNatal
    ? [
        `以【${params.patternName}】為先天骨幹，綜合盤勢底氣達 ${params.overallScore} 分——這份紮實的能力底盤，會陪你穿過每一段運勢起伏。`,
        `先天格局【${params.patternName}】承載力突出（${params.overallScore} 分），無論外在環境怎麼變換，你手上始終握有翻盤與重建的實力。`,
        `本命【${params.patternName}】自帶清晰主軸與厚實底氣（${params.overallScore} 分），是你最值得長期投資的天賦地基。`,
      ]
    : [
        `先天以【${params.patternName}】為核心特質（底盤 ${params.overallScore} 分），只要選對順手的環境與節奏，就能穩定發揮出獨特長處。`,
        `本命格局【${params.patternName}】（${params.overallScore} 分）講求順勢而為與精準聚焦，把力氣放在擅長領域就能越走越穩。`,
        `以【${params.patternName}】為底色（${params.overallScore} 分），比起硬拚體力，你更適合靠策略、節奏與選對舞台拉開差距。`,
      ];

  const dayunNarratives = goodDaYun
    ? [
        `目前走在「${params.daYunFavorability}」大運舞台上，這十年的主旋律偏向資源聚集與舞台放大，很適合拉長視野做關鍵佈局。`,
        `這步【${params.currentDaYunGanZhi}】大運屬於順手助力的「${params.daYunFavorability}」階段，努力更容易被看見，值得大膽把格局做寬。`,
        `行進在「${params.daYunFavorability}」十年週期裡，外在時勢對你相對友善，適合把核心專業與資產穩穩墊高一個台階。`,
      ]
    : [
        `目前行進在「${params.daYunFavorability}」大運階段，這十年的核心課題在於磨深專業、建立紀律與理順結構，越紮實越有後勁。`,
        `這步【${params.currentDaYunGanZhi}】大運屬於重質不重量的「${params.daYunFavorability}」歷練期，把基本功與風控養穩，反能拉開長遠身位。`,
        `走在「${params.daYunFavorability}」十年舞台上，少追短線熱鬧、專注把核心能力與信用存厚，時間會給你豐厚回報。`,
      ];

  const annualNarratives = goodYear
    ? [
        `今年流年氣勢走高（${params.annualScore} 分），屬於這步大運裡的順風推進點，適合把籌備已久的想法正式落實。`,
        `${params.targetYear} 年流年表現亮眼（${params.annualScore} 分），外在回應速度明顯變快，把握旺月出手最容易收割成果。`,
        `今年迎來 ${params.annualScore} 分的順風窗口，很適合主動爭取舞台、推進重要專案或升級生活節奏。`,
      ]
    : toughYear
    ? [
        `今年流年考驗偏多（${params.annualScore} 分）${params.hasNatalClash ? "，同時帶有環境變動訊號" : ""}，把重心放在守住底盤、現金流與睡眠品質就能安穩過關。`,
        `${params.targetYear} 年屬於壓力測試窗（${params.annualScore} 分）${params.hasNatalClash ? "並引動局部調整" : ""}，少做衝動押注、把步調放慢反而最省力。`,
        `今年外在阻力偏高（${params.annualScore} 分）${params.hasNatalClash ? "且伴隨轉折提醒" : ""}，先顧好基本盤與身心餘裕，就是最聰明的年度策略。`,
      ]
    : [
        `今年流年節奏平穩可控（${params.annualScore} 分）${params.hasNatalClash ? "，局部帶有微調契機" : ""}，適合邊推進邊校準方向，按季度穩步累積。`,
        `${params.targetYear} 年走勢溫和（${params.annualScore} 分）${params.hasNatalClash ? "且藏著主動升級的小轉折" : ""}，少了大起大落的干擾，正好按自己的步調紮實前行。`,
        `今年盤勢相對平和（${params.annualScore} 分）${params.hasNatalClash ? "並伴隨彈性調整空間" : ""}，把日常習慣與核心進度顧穩，年底收穫會很踏實。`,
      ];

  return {
    arcId,
    arcTitle: tpl.arcTitle,
    arcTag: tpl.arcTag,
    horizonSummary: `${horizonLead} ${pickSeeded(horizonClosers, seed, 2)}`,
    layers: [
      {
        layer: "本命底色",
        label: `${params.dayMasterLabel} × ${params.ziweiPattern}`,
        statusTone: strongNatal ? "jade" : "gold",
        narrative: pickSeeded(natalNarratives, seed, 3),
      },
      {
        layer: "十年大運",
        label: `${params.currentDaYunGanZhi}大運（${params.currentDaYunAgeRange}）`,
        statusTone: goodDaYun ? "jade" : "indigo",
        narrative: pickSeeded(dayunNarratives, seed, 4),
      },
      {
        layer: "當下流年",
        label: `${params.targetYear} ${params.annualGZ}（${params.annualGanTenGod}・${params.annualScore}分）`,
        statusTone: goodYear ? "jade" : toughYear ? "cinnabar" : "gold",
        narrative: pickSeeded(annualNarratives, seed, 5),
      },
    ],
    multiYearStrategy: strategy,
  };
}

export type DailyFlowTone = "surge" | "steady" | "conserve";

export interface DailyTransitVerdictEntry {
  id: string;
  element: ElementName;
  tone: DailyFlowTone;
  headline: string;
  body: string;
  microAction: string;
}

/**
 * 流日敘事擴充判詞池（24 組 anti-echo 獨立日常語句，嚴格不與總覽同句）
 * 依當日五行 × 節奏傾向（推進 surge／平穩 steady／蓄力 conserve）分層取詞。
 */
export const DAILY_TRANSIT_POOLS_DB: readonly DailyTransitVerdictEntry[] = [
  // 木（開展・規劃・成長）
  { id: "DT-W-S1", element: "木", tone: "surge", headline: "生氣初綻，宜把構想落地成第一步", body: "今日木氣舒展，思緒與連結都比平常輕盈，適合主動開啟對話或定下新專案骨架。", microAction: "挑一件擱置已久的想法，花 20 分鐘寫出可執行的第一版大綱。" },
  { id: "DT-W-S2", element: "木", tone: "surge", headline: "枝葉向光，主動聯絡易見回音", body: "溝通與協作阻力偏低，提出具體合作方案或請求支援時，對方較容易給出正向回應。", microAction: "發出兩則有明確提議的問候或進度同步訊息。" },
  { id: "DT-W-M1", element: "木", tone: "steady", headline: "穩步扎根，整理脈絡勝過急擴張", body: "節奏溫和有條理，適合把既有專案修剪枝節、補齊文件與確認時程。", microAction: "為本週最重要的三項待辦排定明確完成順序。" },
  { id: "DT-W-C1", element: "木", tone: "conserve", headline: "氣旺易分枝，今日重減法不重多線", body: "靈感多但精力有限，同時開太多戰場容易彼此牽扯，先顧好最核心的一條主線。", microAction: "主動取消或延後一項非必要會議，替專注留出空檔。" },
  { id: "DT-W-C2", element: "木", tone: "conserve", headline: "先鬆土後播種，留點空白給身體", body: "外在催促感稍強，硬趕進度容易失焦，適度散步與伸展能讓思緒重新清晰。", microAction: "午間離螢幕 15 分鐘走動透氣，晚上提早半小時收工。" },

  // 火（展現・決斷・推進）
  { id: "DT-F-S1", element: "火", tone: "surge", headline: "明快亮場，適合公開發表與拍板", body: "今日表達力與感染力都在高檔，簡報提案、客戶拜訪或品牌曝光特別容易抓住目光。", microAction: "把最重要的溝通或發表排在精力最清明的上午時段。" },
  { id: "DT-F-S2", element: "火", tone: "surge", headline: "熱度集中，快刀斬亂麻效率高", body: "拖延多日的選擇題今天特別容易看清重點，果斷給出明確答覆能一次省下後續內耗。", microAction: "清理收件匣裡懸而未決的 3 件事，逐一給出明確回覆。" },
  { id: "DT-F-M1", element: "火", tone: "steady", headline: "溫火慢燉，穩定輸出最累積信任", body: "不需刻意拉高音量，把每個承諾準時交付、細節交代清楚，自然贏得旁人放心。", microAction: "檢視今日交付清單，完成後主動留一份簡短紀錄備查。" },
  { id: "DT-F-C1", element: "火", tone: "conserve", headline: "火氣偏急，重大回覆先冷卻十分鐘", body: "情緒與語速容易跟著環境加快，遇見不同意見時先停半拍再回覆，可避免無謂誤會。", microAction: "敏感訊息寫完先存草稿，喝杯溫水隔 10 分鐘再檢查寄出。" },
  { id: "DT-F-C2", element: "火", tone: "conserve", headline: "避免過度消耗，把光亮留給關鍵事", body: "瑣事雜訊偏多，若事事親力親為容易傍晚透支，適度委派或延後次要項目更從容。", microAction: "列出今天「只需做到 80 分即可」的兩件次要任務。" },

  // 土（承載・定錨・收納）
  { id: "DT-E-S1", element: "土", tone: "surge", headline: "根基穩實，利談長期合約與資產配置", body: "今日判斷務實冷靜，特別適合審閱合約條款、檢視預算與敲定跨季合作框架。", microAction: "盤點一項長期支出或合約細節，確認條件對未來一年有利。" },
  { id: "DT-E-S2", element: "土", tone: "surge", headline: "厚積收網，把階段成果正式落袋", body: "適合結案驗收、對帳收款與整理成果報告，讓過去幾週的辛苦轉成看得見的里程碑。", microAction: "把近期完成的工作成果整理成一份可重複引用的案例摘要。" },
  { id: "DT-E-M1", element: "土", tone: "steady", headline: "安穩日課，按部就班即有複利", body: "大局平順少干擾，維持規律飲食、作息與固定產出節奏，就是今天最划算的投資。", microAction: "完成例行核心任務後，把桌面與常用資料夾歸檔清空。" },
  { id: "DT-E-M2", element: "土", tone: "steady", headline: "居中調和，適合傾聽與對齊共識", body: "你今天的沉穩感能讓團隊安心，在跨方協調裡多問一句「大家最在意什麼」很加分。", microAction: "與重要夥伴簡短對齊下週目標，確保彼此認知一致。" },
  { id: "DT-E-C1", element: "土", tone: "conserve", headline: "節奏偏慢，切忌因僵持而硬推", body: "外在回饋時間拉長，把等待空檔用來檢查備案與補給體力，比焦急催促更有收穫。", microAction: "整理備份重要檔案，替下一個高峰期先做好準備。" },

  // 金（果斷・秩序・精修）
  { id: "DT-M-S1", element: "金", tone: "surge", headline: "條理分明，適合定規矩與修整流程", body: "今日邏輯銳利、邊界感清晰，極利於刪減冗餘步驟、談定分工原則與精準除錯。", microAction: "找出一件每週反覆耗時的小流程，設好模板或明確截止規範。" },
  { id: "DT-M-S2", element: "金", tone: "surge", headline: "俐落收口，專注攻克最硬的一關", body: "抗干擾力佳，適合獨處深度作業，把技術難題、報價精算或關鍵文稿一氣呵成完成。", microAction: "關閉通知 60 分鐘，一口氣拿下今天難度最高的一項任務。" },
  { id: "DT-M-M1", element: "金", tone: "steady", headline: "精雕細琢，細節品質決定口碑", body: "宜把時間花在複核數據、校對文字與打磨品質，今天的小細心能省去日後大返工。", microAction: "出貨或發送重要文件前，用清單逐項核對數字與日期。" },
  { id: "DT-M-C1", element: "金", tone: "conserve", headline: "鋒芒略利，溝通留三分人情餘地", body: "標準一高容易語氣偏直，對事嚴謹之餘多給一句具體肯定，合作推進會順暢許多。", microAction: "提出修改意見前，先明確說出對方做得最好的兩個細節。" },

  // 水（流動・洞察・轉化）
  { id: "DT-WA-S1", element: "水", tone: "surge", headline: "靈感活絡，跨界交流易得意外解法", body: "思維彈性與直覺同步在線，讀一篇不同領域的文章或與異業朋友聊聊，常能激出好點子。", microAction: "花 15 分鐘記錄三個跳脫現有框架的新嘗試方向。" },
  { id: "DT-WA-S2", element: "水", tone: "surge", headline: "順水行舟，彈性應變反占上風", body: "環境若出現臨時微調，順著新條件快速改寫方案，比固守原計畫更能抓住機會。", microAction: "替今天的主要行程預留 30 分鐘彈性緩衝窗。" },
  { id: "DT-WA-M1", element: "水", tone: "steady", headline: "靜水深察，適合閱讀研究與復盤", body: "適合安靜吸收資料、觀察趨勢與寫下個人心得，把零散線索沉澱成清楚見解。", microAction: "睡前用三句話記下今天最有感的觀察與明天唯一重點。" },
  { id: "DT-WA-C1", element: "水", tone: "conserve", headline: "思緒易散，先定錨再回應外界", body: "資訊量過大容易讓人心浮，減少無目的滑動與反覆猜測，把注意力拉回眼前一件小事。", microAction: "關閉非必要推播，先完成一件 10 分鐘內能收尾的具體任務。" },
  { id: "DT-WA-C2", element: "水", tone: "conserve", headline: "低調蓄能，好睡眠勝過熬夜硬撐", body: "能量偏內收，適合早點結束無效社交、泡杯熱茶或聽段舒緩音樂，把狀態養回滿格。", microAction: "今晚比平常提早 30 分鐘遠離螢幕，讓大腦徹底休息。" },
];

export function pickDailyTransitNarrative(params: {
  element: ElementName;
  tone: DailyFlowTone;
  seedKey: string;
}): DailyTransitVerdictEntry {
  const pool = DAILY_TRANSIT_POOLS_DB.filter(
    (entry) => entry.element === params.element && entry.tone === params.tone,
  );
  const fallbackPool =
    pool.length > 0
      ? pool
      : DAILY_TRANSIT_POOLS_DB.filter((entry) => entry.element === params.element);
  const active = fallbackPool.length > 0 ? fallbackPool : DAILY_TRANSIT_POOLS_DB;
  const seed = fnv1a32(`${params.element}|${params.tone}|${params.seedKey}`);
  return active[seed % active.length];
}
