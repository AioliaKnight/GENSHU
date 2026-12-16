/**
 * GENSHU · 玄樞 — Personal 6-Domain Stem Playbook & Cross-Dimension Narrative DB
 *
 * Eliminates repetitive boilerplate across PersonalDossier (6 life domains) and
 * Ten-System CrossVerification (6 dimensions × 4 East-West resonance states).
 * Grounded in 10 Heavenly Stems (十天干原廠氣質) × Modern Practical Scenarios.
 */

import type { ElementName } from "@/lib/types";
import { fnv1a32 } from "@/lib/utils/mathCore";

export interface StemDomainPlaybook {
  stem: string;
  archetypeShort: string;
  personality: {
    scenarioHook: string;
    actionTip: string;
    redFlag: string;
  };
  career: {
    redFlag: string;
    actionTip: string;
  };
  wealth: {
    verdictLead: string;
    actionTip: string;
  };
  love: {
    verdictLead: string;
    actionTip: string;
    redFlag: string;
  };
  health: {
    scenarioHook: string;
    actionTip: string;
    redFlag: string;
  };
  social: {
    verdictLead: string;
    actionTip: string;
    redFlag: string;
  };
}

export const STEM_DOMAIN_PLAYBOOK_DB: Record<string, StemDomainPlaybook> = {
  甲: {
    stem: "甲",
    archetypeShort: "喬木開創型",
    personality: {
      scenarioHook: "甲木天生直往高處長，最怕被瑣碎規則綁手腳；遇兩難時別硬頂著開幹，先抽離 12 小時看清大局",
      actionTip: "甲木決策最忌「一口氣扛下所有責任」，先切出主戰場，其餘交給系統或夥伴分擔。",
      redFlag: "為了維持領頭羊尊嚴而硬撐到底，錯過及時轉向或求助的最佳窗口",
    },
    career: {
      redFlag: "甲木容易「只顧開疆闢土卻忽略收口與向上同步」，讓前期戰功被後來者收割",
      actionTip: "把甲木的開創力綁在「能掛名、可累積複利」的代表作上，別幫沒有成長空間的專案當永久救火隊。",
    },
    wealth: {
      verdictLead: "甲木生財靠「大格局主線＋果斷收網」",
      actionTip: "甲木進帳常呈階梯式跳躍：每完成一筆大單立刻切出 25% 進只進不出底倉，防止順風時過度擴張。",
    },
    love: {
      verdictLead: "甲木要的是能並肩看風景、而非事事管束你的同行者",
      actionTip: "甲木表達關心偏務實，記得每週留一次「不談工作與進度」的純粹相處，讓伴侶感受到柔軟溫度。",
      redFlag: "把伴侶當成需要被指導的對象，或一發生摩擦就用沉默硬扛拒絕低頭",
    },
    health: {
      scenarioHook: "甲木精力像樹冠向上衝，熬夜與長期緊繃最先傷肝膽與肩頸筋膜",
      actionTip: "甲木修復首重「早睡與伸展排壓」：每晚 23:30 前放下工作螢幕，搭配 10 分鐘拉筋鬆開緊繃肩背。",
      redFlag: "仗著體力底盤好連續數週透支，直到偏頭痛或睡眠中斷才被迫停機",
    },
    social: {
      verdictLead: "甲木人脈貴在「志同道合的開創型盟友」而非點頭之交",
      actionTip: "甲木經營人脈最有效的方式是「主動搭台分享資源」，每季深度連結 3–5 位能互相抬轎的實力派。",
      redFlag: "太講義氣而替信用不明的熟人背書或扛責，把原本的好人緣變成隱性負擔",
    },
  },
  乙: {
    stem: "乙",
    archetypeShort: "藤蘿巧勢型",
    personality: {
      scenarioHook: "乙木心思細膩善察風向，遇抉擇最怕「顧慮太多人反而委屈自己」，先把自己的底線寫下來",
      actionTip: "乙木順流關鍵在「借勢不內耗」：先問這件事是否符合自身長期節奏，再決定要不要配合他人。",
      redFlag: "過度體貼外界情緒而反覆修改立場，最後耗盡心力卻沒換來對等尊重",
    },
    career: {
      redFlag: "乙木擅長協調卻易淪為「萬能幕僚／救火窗口」，忙了一整年卻缺少可獨立定價的核心標籤",
      actionTip: "把乙木的審美、整合與溝通天賦包裝成「顧問方案或跨界作品」，從執行幕僚升級為策略合夥人。",
    },
    wealth: {
      verdictLead: "乙木聚財靠「靈活借台＋多點長尾複利」",
      actionTip: "乙木適合「穩定主業現金流＋低波動自動化定投」，每次斜槓或分潤入帳先鎖進儲蓄底倉，避免情緒消費。",
    },
    love: {
      verdictLead: "乙木需要情緒細膩、懂得回應你內在敏感度的安穩港灣",
      actionTip: "乙木在關係裡習慣先忍後冷，與其等對方猜心，不如在平靜時用「我需要…」溫和說清真實期待。",
      redFlag: "因心軟或害怕衝突而長期遷就消耗型伴侶，把委屈積累到臨界點才突然斷聯",
    },
    health: {
      scenarioHook: "乙木神經感知敏銳，環境雜音與情緒積鬱最容易轉為淺眠、腸胃敏感或莫名疲倦",
      actionTip: "乙木修復重在「降噪與溫養」：每天保留 20 分鐘無訊息干擾的獨處散步或溫熱泡腳，讓神經徹底歸零。",
      redFlag: "長期吸收周遭人的負面情緒卻沒有出口，導致自律神經失調與慢性疲勞",
    },
    social: {
      verdictLead: "乙木天生自帶「柔中帶韌的跨圈連結力」，選對平台能事半功倍",
      actionTip: "乙木善用「輕量高頻＋精準引薦」：替兩位互相需要的朋友牽線，會迅速累積你的高價值貴人磁場。",
      redFlag: "把寶貴週末花在無邊界的情緒垃圾桶聚會，反而疏遠了能帶你升級的核心圈",
    },
  },
  丙: {
    stem: "丙",
    archetypeShort: "烈陽發散型",
    personality: {
      scenarioHook: "丙火自帶熱度與感染力，卡關主因多半在於「同時點燃太多火頭導致收不了尾」",
      actionTip: "丙火發揮最大威力的秘訣是「聚焦收束」：每季只全力推 1–2 個主舞台，把熱度轉成實打實的成果。",
      redFlag: "一時興起答應過多邀約或承諾，熱度退去後陷入厭倦與履約壓力",
    },
    career: {
      redFlag: "丙火爆發力強卻怕「虎頭蛇尾或直率言詞踩到政治雷區」，讓原本亮眼的表現被細節扣分",
      actionTip: "讓丙火站在「提案、品牌發聲、市場破冰」前線，並搭配細心夥伴或檢查清單把關收尾交付。",
    },
    wealth: {
      verdictLead: "丙火生財靠「高能見度影響力＋防衝動溢價支出」",
      actionTip: "丙火容易賺得快也花得爽，務必設定「入帳當日自動扣款 25% 進長期底倉」，大額消費強制冷靜 72 小時。",
    },
    love: {
      verdictLead: "丙火需要能欣賞你真誠熱烈、且在關鍵時刻接住你情緒落差的伴侶",
      actionTip: "丙火愛得坦率，提醒自己在情緒高點別說重話，冷靜 30 分鐘後再談解決方案，感情會穩固數倍。",
      redFlag: "把伴侶的慢熱誤解為冷淡而急於逼問，或因面子問題把小爭執升級成對立",
    },
    health: {
      scenarioHook: "丙火節奏快、心火易旺，長期高張力輸出最先反映在心悸、上火、眼壓與入睡困難",
      actionTip: "丙火養生重在「降火與午間短休」：下午減少過量咖啡因，晚間以微流汗有氧或冥想釋放多餘亢奮。",
      redFlag: "靠熬夜與高刺激飲食維持亢奮感，忽略身體已經出現的燥熱與過勞警訊",
    },
    social: {
      verdictLead: "丙火走到哪都自帶聚光燈，貴人多來自「被你真誠與行動力打動的人」",
      actionTip: "丙火交友重在「篩選留存」：熱鬧場子認識人脈後，只挑 3–5 位價值觀契合、信用透明的夥伴深交。",
      redFlag: "對剛認識的人掏心掏肺、輕信口頭畫餅，事後才發現對方只是在消耗你的熱忱",
    },
  },
  丁: {
    stem: "丁",
    archetypeShort: "燭火洞察型",
    personality: {
      scenarioHook: "丁火外柔內明、洞察極深，最常耗盡電力的根源在於「腦中反覆推演最壞劇本」",
      actionTip: "丁火決策時把腦中顧慮寫成 3 條具體事實清單，用小步驗證取代反覆空想，直覺準度會立刻顯現。",
      redFlag: "把還沒發生的假設當成既定事實過度焦慮，或默默扣分卻從不給對方溝通機會",
    },
    career: {
      redFlag: "丁火擅長深度鑽研卻容易「過度追求完美而延遲曝光」，讓實力較弱但敢發聲的人搶先卡位",
      actionTip: "將丁火的洞察力轉化為「專精領域的深度內容、設計或顧問服務」，用 80 分成品先上線再快速迭代。",
    },
    wealth: {
      verdictLead: "丁火聚財靠「精準眼光深耕少數標的＋穩健守成」",
      actionTip: "丁火適合「先深研再重倉、絕不跟風追高」的投資紀律，搭配固定比例現金底倉就能長期跑贏市場。",
    },
    love: {
      verdictLead: "丁火要的是靈魂能深聊、細節有默契、且不敷衍你的真誠關係",
      actionTip: "丁火對細節敏感，發現心裡有疙瘩時在 48 小時內溫和攤開討論，別讓小誤會在心裡發酵成冰牆。",
      redFlag: "用試探或冷處理測試對方在不在乎，反而把原本能說開的關係推遠",
    },
    health: {
      scenarioHook: "丁火思慮細密、夜間大腦特別活躍，最易引發淺眠多夢、眼腦過勞與氣血偏虛",
      actionTip: "丁火修復重在「睡前儀式感」：睡前 1 小時切離資訊流、調暗燈光並溫敷眼肩，把思緒收回身體。",
      redFlag: "習慣深夜滑手機或邊想事情邊入睡，讓大腦整晚處於低度運轉而越睡越累",
    },
    social: {
      verdictLead: "丁火不靠海量社交取勝，而是靠「一句點破盲點的深度信任」贏得高階貴人",
      actionTip: "丁火最適合 1 對 1 深度對談或小型同溫專業圈，固定與 4–5 位有思想深度的朋友交換情報。",
      redFlag: "勉強自己融入吵雜敷衍的大場子應酬，事後身心掏空卻換不到實質合作",
    },
  },
  戊: {
    stem: "戊",
    archetypeShort: "高山厚重型",
    personality: {
      scenarioHook: "戊土穩重抗壓、承諾極重，最容易陷入的盲點是「習慣先扛著不動，等到快撐不住才想換跑道」",
      actionTip: "戊土升級的關鍵在於「主動微調」：每季檢視一次手邊任務，果斷卸下早已沒有回報的舊包袱。",
      redFlag: "過度依賴熟悉路徑而抗拒必要變革，或因不好意思拒絕而默默扛下他人的爛攤子",
    },
    career: {
      redFlag: "戊土靠信用與扛事累積口碑，卻常因「不懂主動展現戰果與重新談價」而被當作理所當然的基石",
      actionTip: "善用戊土的統籌與落地實力，往「專案總控、團隊管理、長期資產型業務」站位，並定期量化戰績談酬。",
    },
    wealth: {
      verdictLead: "戊土蓄財靠「厚實本業底盤＋長期硬資產複利」",
      actionTip: "戊土天生適合築庫：建立「營運週轉／生活費／長期資產」三帳戶隔離，避免替親友周轉而掏空底倉。",
    },
    love: {
      verdictLead: "戊土給得出最厚實的承諾，也值得一個懂得珍惜你付出、不把穩重當木訥的伴侶",
      actionTip: "戊土習慣用行動代替甜言，偶爾多說一句明確的讚美與感謝，會讓伴侶的安全感與親密度倍增。",
      redFlag: "把委屈和壓力全吞進肚子裡，直到某天徹底心寒才提出不可逆的決定",
    },
    health: {
      scenarioHook: "戊土承載力強但代謝偏慢，長期久坐與壓力囤積最先反映在脾胃消化、濕氣重與腰背僵硬",
      actionTip: "戊土保養重在「動起來排濕與規律飲食」：每週 3 次中等強度流汗運動，三餐定時且少碰冰飲甜膩。",
      redFlag: "覺得自己耐操就忽略久坐、飲食失衡與體重緩升，拖到健檢亮紅燈才開始補救",
    },
    social: {
      verdictLead: "戊土是圈子裡最讓人放心的壓艙石，貴人多來自「長期共事後徹底信任你的決策者」",
      actionTip: "戊土經營人脈不必花俏，保持「答應的事必有回音」，同時主動多接觸跨領域思維敏捷的新朋友。",
      redFlag: "因為重情重義而對反覆失信的人一再寬容，讓單向索取的人佔用你的核心資源",
    },
  },
  己: {
    stem: "己",
    archetypeShort: "田園細琢型",
    personality: {
      scenarioHook: "己土包容細緻、規劃力強，遇兩難時最怕「想面面俱到結果自己先焦頭爛額」",
      actionTip: "己土決策先排定「最重要的一件事」，允許次要項目做到 75 分就好，專注力與效率會瞬間釋放。",
      redFlag: "為顧全所有人感受而不斷退讓邊界，事後卻在心裡反覆糾結內耗",
    },
    career: {
      redFlag: "己土執行細膩、很會把混亂整理成秩序，卻常因「太低調謙讓」錯失主導權與升遷紅利",
      actionTip: "把己土的流程化、產品打磨與細節掌控能力做成「可複製的方法論或團隊標準」，讓價值被高層看見。",
    },
    wealth: {
      verdictLead: "己土理財靠「精準現金流紀律＋細水長流複利」",
      actionTip: "己土擅長精打細算，最忌因熟人推薦而投入看不懂的高風險標的；守住長期紀律與現金流規劃最穩妥。",
    },
    love: {
      verdictLead: "己土在關係裡細心體貼，最適合懂得回饋、生活節奏踏實的長久伴侶",
      actionTip: "己土照顧對方時記得保留自己的興趣與獨處空間，讓關係是「雙向滋養」而非單方面承擔。",
      redFlag: "因為怕破壞和諧而壓抑真實需求，或過度操心對方的生活細節引發雙方窒息感",
    },
    health: {
      scenarioHook: "己土思慮多、操心重，精神緊繃最容易直接表現在腸胃脹氣、消化不良與肩頸痠緊",
      actionTip: "己土調養首重「溫食減思」：用餐時不邊回工作訊息，晚間透過熱敷腹部或輕度瑜伽放鬆身心。",
      redFlag: "壓力大時用精緻澱粉或宵夜安撫情緒，反而加重脾胃負擔與白天嗜睡",
    },
    social: {
      verdictLead: "己土親和度高、極易讓人卸下心防，是團隊裡最關鍵的潤滑劑與資源樞紐",
      actionTip: "己土拓展貴人圈要練習「溫和而堅定的界線」，把細心與協助優先留給懂得互相成就的長期夥伴。",
      redFlag: "不懂拒絕熟人的臨時請託，導致自己的正事被切碎、長期處於隱性過勞",
    },
  },
  庚: {
    stem: "庚",
    archetypeShort: "剛金決斷型",
    personality: {
      scenarioHook: "庚金果斷重效率、最討厭拖泥帶水，卡關主因往往在於「看不慣低效流程而心生躁火」",
      actionTip: "庚金行動力極強，重大拍板前強迫自己先聽一個反方觀點再落槌，能把勝率從 70% 拉到 95%。",
      redFlag: "追求一步到位而語氣過直，事情做對了卻無意間樹敵或消耗團隊士氣",
    },
    career: {
      redFlag: "庚金擅長攻堅破局，卻容易在「需要耐心磨合或長期佈局的階段」因不耐煩而提早離場",
      actionTip: "把庚金的改革與拆解硬骨頭能力放在「轉型期、業績攻堅、制度重整」等高獎金賽道，回報最大。",
    },
    wealth: {
      verdictLead: "庚金賺錢靠「精準出手＋嚴格停損紀律」",
      actionTip: "庚金看準趨勢敢下重手，但也務必在進場前就寫好「停利與停損線」，絕不靠情緒與市場硬碰硬。",
    },
    love: {
      verdictLead: "庚金外剛內熱、極護短，需要坦率直接、能與你思想過招而不玻璃心的伴侶",
      actionTip: "庚金在親密關係裡別把職場的「糾錯模式」帶回家：先肯定對方感受，再給建議，感情會順暢非常多。",
      redFlag: "遇到情緒問題只想快速講道理結案，忽略伴侶當下其實只需要被傾聽與安撫",
    },
    health: {
      scenarioHook: "庚金意志強硬、常把不適硬吞下去，長期高壓最易帶來肩頸緊繃、過度疲勞與睡眠節律失衡",
      actionTip: "庚金修復首重「規律重訓＋深呼吸拉筋」：用有節奏的體能訓練釋放壓力，並嚴守年度健檢。",
      redFlag: "把身體痠痛或胸悶當成小事硬撐，直到急性發炎或運動拉傷才被迫休息",
    },
    social: {
      verdictLead: "庚金重義氣、說話算話，最吸引「同樣乾脆、不玩虛招的實戰派貴人」",
      actionTip: "庚金經營人脈的加分秘訣是「對事鋒利、對人留三分餘地」，關鍵時刻一句真誠力挺能換來鐵桿盟友。",
      redFlag: "一時看不慣他人作風就當場拆台，錯失原本可以跨界合作的潛在資源",
    },
  },
  辛: {
    stem: "辛",
    archetypeShort: "珠玉精煉型",
    personality: {
      scenarioHook: "辛金品味敏銳、自尊極高，最消耗能量的往往是「對細節過度挑剔與太在意他人評價」",
      actionTip: "辛金要練習區分「核心品質」與「次要枝節」：把吹毛求疵留給關鍵作品，日常瑣事放過自己。",
      redFlag: "因害怕不夠完美而遲遲不敢出手，或因一句無心批評就陷入長時間自我懷疑",
    },
    career: {
      redFlag: "辛金專業精度高卻常「不屑做基礎曝光與關係鋪墊」，讓實力配不上應得的市場定價",
      actionTip: "善用辛金的精品感與精準判斷，走「高單價客製、精品品牌、專業評鑑／財務法務策略」路線。",
    },
    wealth: {
      verdictLead: "辛金聚財靠「高溢價精品定位＋質感資產配置」",
      actionTip: "辛金對品質要求高，花錢前先區分「能增值的投資」與「純粹為體面買單的消耗」，資產累積速度立刻翻倍。",
    },
    love: {
      verdictLead: "辛金在感情裡寧缺勿濫，需要懂得尊重分寸、氣質乾淨且言行一致的伴侶",
      actionTip: "辛金習慣用冷靜掩飾在意，適度向信任的伴侶展現柔軟與真實需求，對方才接得住你的心意。",
      redFlag: "心裡打分數扣到零才突然轉身離開，過程中卻從未清楚說過自己在意什麼",
    },
    health: {
      scenarioHook: "辛金神經纖細、對空氣品質與環境整潔敏感，過勞時最常反映在呼吸道、皮膚過敏與睡眠淺",
      actionTip: "辛金保養重在「潤燥與環境舒壓」：保持居室通風潔淨、多補溫水與深層伸展，減少深夜過度思慮。",
      redFlag: "長期處於高壓緊繃又愛面子硬撐，導致免疫力下降或反覆過敏疲倦",
    },
    social: {
      verdictLead: "辛金自帶精緻氣場，貴人多半是「同樣重視專業格調與高標準的關鍵伯樂」",
      actionTip: "辛金最適合精選高質感專業圈與小型沙龍，以「穩定交付高品質作品」自然吸引高端資源靠攏。",
      redFlag: "因第一印象挑剔就過早關上大門，錯過外表樸實但手握關鍵資源的潛力夥伴",
    },
  },
  壬: {
    stem: "壬",
    archetypeShort: "江河智謀型",
    personality: {
      scenarioHook: "壬水思維開闊、應變極快，最大的挑戰在於「想法跑得太快、中途換賽道太頻繁」",
      actionTip: "壬水要給自己設一條「防漂移河道」：選定核心目標後，至少連續深耕 90 天再評估是否轉向。",
      redFlag: "同時開啟太多有趣的新計畫導致精力稀釋，每件事都做到 70% 卻少了臨門一腳",
    },
    career: {
      redFlag: "壬水看局透徹、擅長借勢跨界，卻易因「輕視重複枯燥的基礎收尾」而在最後一哩路失分",
      actionTip: "把壬水的全局視野放在「商業模式設計、跨國／跨界整合、趨勢策略」，並用系統工具幫自己鎖定交付節奏。",
    },
    wealth: {
      verdictLead: "壬水生財靠「順趨勢大流＋設好蓄水堤防」",
      actionTip: "壬水財來得活也流得快，最需要「強制分帳＋部分轉入低流動性穩健資產」，才能把流量變留量。",
    },
    love: {
      verdictLead: "壬水嚮往自由與智識共鳴，最適合能一起探索世界、又各自保有獨立空間的伴侶",
      actionTip: "壬水在關係裡要記得給對方「明確的預期感」：行程或想法變動時提前一句報備，安全感就能穩穩建立。",
      redFlag: "害怕被情緒綁住而下意識保持距離，讓重視承諾的伴侶感到抓不住重心",
    },
    health: {
      scenarioHook: "壬水腦力運轉快、作息容易隨興漂移，熬夜與晝夜顛倒最先耗損腎氣、記憶專注力與下肢循環",
      actionTip: "壬水養生首重「固定起床時間與水分循環」：哪怕前晚晚睡也維持節律，搭配快走或游泳活絡循環。",
      redFlag: "把熬夜當成靈感來源，長期日夜節律紊亂導致白天腦霧與免疫力下滑",
    },
    social: {
      verdictLead: "壬水三教九流都能聊得來，貴人常出現在「跨界交流與意想不到的弱連結」之中",
      actionTip: "壬水善用「資訊交換＋趨勢分享」建立人脈磁場，同時記得定期回訪核心老友，把廣度沉澱成深度。",
      redFlag: "泛泛之交太多卻疏於篩選信用底線，在關鍵合作上踩進口惠而實不至的坑",
    },
  },
  癸: {
    stem: "癸",
    archetypeShort: "甘霖靈感型",
    personality: {
      scenarioHook: "癸水直覺極強、共情深刻，卡關時多半是因為「吸收了太多外界雜訊而分不清哪個才是自己的聲音」",
      actionTip: "癸水做重大決定前先斷網獨處 1 小時，把直覺第一念頭寫下來，往往比反覆問十個人更精準。",
      redFlag: "過度解讀他人的眼神或語氣而陷入內耗，或在還沒求證前就默默退縮",
    },
    career: {
      redFlag: "癸水創意與感知力極佳，卻常因「定價保守、不善談商業條件」而讓高價值智慧被廉價消耗",
      actionTip: "將癸水的洞察、內容創作、心理／研究或策劃天賦打包成「高價值知識產品與長期顧問服務」。",
    },
    wealth: {
      verdictLead: "癸水聚財靠「專業智慧變現＋遠離情緒化決策」",
      actionTip: "癸水理財最怕聽信焦慮訊息或人情投資；用「自動化定期定額＋清晰帳本」就能把靈感實力化為實質淨值。",
    },
    love: {
      verdictLead: "癸水深情細膩，需要情緒穩定、說話真誠、能讀懂你言外之意的溫柔戰友",
      actionTip: "癸水別把所有感受都藏在心裡等對方悟出來，練習直接說出「我現在需要一個擁抱／需要你聽我說」，關係會輕鬆許多。",
      redFlag: "過度共情對方的困難而扮演拯救者，最後在失衡關係裡耗乾自己的能量",
    },
    health: {
      scenarioHook: "癸水體質偏敏感、易受天氣與情緒起伏牽動，過勞時最先表現在水腫、手腳冰涼、多夢與精力透支",
      actionTip: "癸水調養首重「保暖排濕與情緒清零」：少喝冰飲、多溫熱飲食與泡澡，並減少睡前接收高刺激新聞。",
      redFlag: "長期壓抑情緒又缺乏身體活動，讓濕氣與疲憊感不斷累積影響白日專注",
    },
    social: {
      verdictLead: "癸水靠「潤物細無聲的同理與精準洞見」贏得深交，貴人往往出現在文教、顧問與專業圈",
      actionTip: "癸水不必強迫自己當派對主角，專注經營 3–5 位真誠互信的深度摯友與導師，反而常在關鍵時刻得貴人點撥。",
      redFlag: "對邊界感薄弱的對象心軟妥協，默默替他人承擔情緒與人情債",
    },
  },
};

export function getStemDomainPlaybook(stem: string): StemDomainPlaybook {
  return STEM_DOMAIN_PLAYBOOK_DB[stem] || STEM_DOMAIN_PLAYBOOK_DB["甲"];
}

function pickByKey<T>(items: T[], key: string, offset = 0): T {
  const idx = (fnv1a32(key) + offset) % items.length;
  return items[idx];
}

/**
 * Multi-variant wealth summary narratives — eliminates the single hardcoded opening
 * so different charts receive distinct, grounded, everyday financial prose.
 */
export function composeWealthSummaryNarrative(params: {
  seedKey: string;
  dmGan: string;
  dmElement: string;
  wealthStars: string;
  propertyStars: string;
  moneyTruth: string;
}): string {
  const { seedKey, dmGan, dmElement, wealthStars, propertyStars, moneyTruth } = params;
  const variants = [
    `賺得到錢和留得住錢，往往是兩門不同的功課。你的財帛宮【${wealthStars}】決定主動進帳的空間，田宅宮【${propertyStars}】才是真正能留下來的淨資產——對【${dmGan}${dmElement}】而言，最核心的金錢課題正是「${moneyTruth}」。`,
    `看財運不能只看帳面收入，更要看最後留得下多少。財帛宮【${wealthStars}】替你打開現金流入口，田宅宮【${propertyStars}】負責把成果存成資產底氣；掌握【${dmGan}${dmElement}】的關鍵提醒：「${moneyTruth}」，財庫就會越養越厚。`,
    `你的金錢結構由財帛宮【${wealthStars}】主掌進帳節奏、兄弟宮把關手邊週轉、田宅宮【${propertyStars}】守住長期淨值。回到【${dmGan}${dmElement}】的日常消費與理財習慣，最值得記在心上的一句話是：「${moneyTruth}」。`,
    `對【${dmGan}${dmElement}】來說，理財真正的分水嶺藏在「${moneyTruth}」。財帛宮【${wealthStars}】顯示你的賺錢風格，田宅宮【${propertyStars}】則是你的存錢保險箱——把進帳與儲蓄分開管理，資產累積會明顯提速。`,
    `如果把財務當成一條河流，財帛宮【${wealthStars}】決定水量大小，田宅宮【${propertyStars}】決定水庫蓄水力。對【${dmGan}${dmElement}】而言，只要先守住「${moneyTruth}」這個關鍵點，就不用再為錢來得快、去得也快而焦慮。`,
  ];
  return pickByKey(variants, seedKey, 0);
}

/**
 * Varied, natural topic verdict framing — replaces repetitive "直斷（...）：" prefix
 * across all 6 personal topics on the same page.
 */
export function formatPersonalTopicVerdict(params: {
  seedKey: string;
  topicKey: "personality" | "wealth" | "love" | "health" | "social";
  body: string;
}): string {
  const { seedKey, topicKey, body } = params;
  const leadMap: Record<typeof topicKey, string[]> = {
    personality: ["給你的核心提醒：", "認識自己最關鍵的一句話：", "掌握這一點，做事會順很多："],
    wealth: ["理財最重要的原則：", "守住財庫的關鍵：", "最務實的金錢策略："],
    love: ["感情裡最值得記住的事：", "關係長久的關鍵密碼：", "相處上最實在的建議："],
    health: ["今年最該守住的健康底線：", "照顧身體的優先順序：", "幫自己留住元氣的關鍵："],
    social: ["經營人脈最聰明的做法：", "挑對貴人的核心準則：", "職場與合作最該記住的一點："],
  };
  const lead = pickByKey(leadMap[topicKey], seedKey, 1);
  return `${lead}${body}`;
}

/**
 * Multi-variant Top Do / Top Don't action playbooks for PersonalDossier
 */
export function composePersonalTopActions(params: {
  seedKey: string;
  topMonthsText: string;
  lowMonthsText: string;
  industryPair: string;
  hdAuthShort: string;
  notSelf: string;
  watchOrgan: string;
  watchHabit: string;
}): { topDo: string[]; topDont: string[] } {
  const { seedKey, topMonthsText, lowMonthsText, industryPair, hdAuthShort, notSelf, watchOrgan, watchHabit } = params;
  const doSets: string[][] = [
    [
      `把今年最關鍵的提案、轉職或重要發表集中排在【${topMonthsText}】，優先深耕「${industryPair}」相關領域。`,
      `建立「入帳先留 20% 儲蓄＋6 個月緊急預備金」的自動分帳習慣，重要決定先聽從【${hdAuthShort}】再拍板。`,
      `把【${watchOrgan}】列為年度保養重點（${watchHabit}），並固定聯絡 5 位真正互信的核心朋友。`,
    ],
    [
      `趁【${topMonthsText}】這幾段順風窗口主動爭取舞台與好條件，把專注力押在最擅長的「${industryPair}」方向。`,
      `替財務設好「生活費與長期儲蓄分開」的簡單規則，遇到需要表態的大事時給【${hdAuthShort}】一點確認時間。`,
      `每週保留固定時間照顧【${watchOrgan}】（${watchHabit}），體力穩了，判斷力與運氣自然跟著上來。`,
    ],
    [
      `把今年最想完成的代表作或談薪目標鎖定在【${topMonthsText}】推進，善用「${industryPair}」放大你的專業價值。`,
      `每次進帳先撥出一筆不動用的安心底倉，面對邀約與承諾時用【${hdAuthShort}】篩掉讓你勉強的選項。`,
      `順著身體節奏保養【${watchOrgan}】（${watchHabit}），把社交時間濃縮給能彼此成就的少數知交。`,
    ],
  ];

  const dontSets: string[][] = [
    [
      `在相對承壓的【${lowMonthsText}】避免高風險借貸、口頭合夥出資，或一時氣頭上衝動離職。`,
      `別在被催促的情況下倉促答應——只要心裡浮現「${notSelf}」的警訊，先禮貌延後 48 小時再回覆。`,
      `少用熬夜與硬撐換取安全感，也別同時開超過兩條分散心力的支線任務。`,
    ],
    [
      `走到【${lowMonthsText}】時暫緩不可逆的大額押注與人情擔保，先守住手邊現金流最安心。`,
      `拒絕為了迎合旁人期待而勉強點頭；一旦出現「${notSelf}」的耗電感，就是身體在提醒你踩煞車。`,
      `停止把週末耗在讓人疲憊的無效應酬裡，把精力留給真正重要的作品與休息。`,
    ],
    [
      `在需要保守蓄力的【${lowMonthsText}】切忌聽信明牌加碼、簽署條款模糊的合約或情緒化做大決定。`,
      `別讓外界的急迫感打亂你的節奏——出現「${notSelf}」訊號時先停下來睡一覺再決定。`,
      `避免同時追太多目標導致精疲力竭，先顧好睡眠與基本盤，比硬撐加班有效得多。`,
    ],
  ];

  return {
    topDo: pickByKey(doSets, seedKey, 2),
    topDont: pickByKey(dontSets, seedKey, 3),
  };
}

/**
 * Context-aware Plain-Language Action Synthesizer for Ten-System Cross-Verification.
 * Uses natural, human-sounding East-West posture phrasing and deterministic seeded variation.
 */
export function composeCrossDimPlainAction(params: {
  dimension: string;
  signalType: string;
  weightedScore: number;
  eastAvg: number;
  westAvg: number;
  eastWestStatus: string;
  dispersion: number;
  topSystem: string;
  bottomSystem: string;
  dmGan: string;
  xiYong: ElementName[];
  hdAuthority: string;
  yearPressure: number;
  mercRetro: boolean;
}): string {
  const {
    dimension,
    signalType,
    weightedScore,
    eastAvg,
    westAvg,
    dispersion,
    topSystem,
    bottomSystem,
    dmGan,
    xiYong,
    hdAuthority,
    yearPressure,
    mercRetro,
  } = params;

  const pb = getStemDomainPlaybook(dmGan);
  const xiStr = xiYong.join("／") || "喜用";
  const eastStronger = eastAvg - westAvg >= 8;
  const westStronger = westAvg - eastAvg >= 8;
  const seedKey = `${dimension}|${dmGan}|${topSystem}|${bottomSystem}|${weightedScore}`;

  const eastLead = pickByKey(
    [
      `外在時機比你想像的更順手（東 ${eastAvg}／西 ${westAvg}）`,
      `大環境已經替你鋪好台階，內心步調稍微保守（東 ${eastAvg}／西 ${westAvg}）`,
    ],
    seedKey,
    0
  );
  const westLead = pickByKey(
    [
      `你內心很有想法與動能，只是外在節奏還沒完全跟上（西 ${westAvg}／東 ${eastAvg}）`,
      `內在轉變的渴望很強，外部環境則還在醞釀（西 ${westAvg}／東 ${eastAvg}）`,
    ],
    seedKey,
    1
  );
  const syncLead = pickByKey(
    [
      `東西方觀點相當一致（東 ${eastAvg}／西 ${westAvg}）`,
      `外在時機與內心狀態節奏同步（東 ${eastAvg}／西 ${westAvg}）`,
    ],
    seedKey,
    2
  );

  if (dimension === "事業官祿") {
    if (weightedScore >= 68 && signalType !== "矛盾信號") {
      return `${syncLead}，整體事業順風度達 ${weightedScore} 分：把握「${topSystem}」點出的強項主動爭取主導權或談薪，關鍵發表優先排在喜用（${xiStr}）旺月；${pb.career.actionTip}`;
    }
    if (eastStronger) {
      return `${eastLead}：舞台與流年機會其實已經到位，留意「${bottomSystem}」提醒的內在顧慮，先用小步接下高能見度任務暖身，不必等到 100% 完美才出手。`;
    }
    if (westStronger) {
      return `${westLead}：先在現有位置累積帶得走的作品與人脈，切忌一時衝動裸辭硬闖，等順風月再切換跑道最穩。`;
    }
    return `${syncLead}（${weightedScore} 分）：今年事業走穩中求進路線，發揮「${topSystem}」長處累積口碑，同時避開「${bottomSystem}」提醒的消耗環節。`;
  }

  if (dimension === "財運累積") {
    if (weightedScore >= 68 && signalType !== "矛盾信號") {
      return `${syncLead}，進帳動能不錯（${weightedScore} 分）：${pb.wealth.verdictLead}——大筆收入進帳時先抽 25–30% 進長期底倉，再用「${topSystem}」強項放大主業回報。`;
    }
    if (signalType === "矛盾信號" || weightedScore < 58) {
      return `財務面存在明顯拉扯（波動 ±${dispersion}）：先鎖穩 6 個月緊急預備金，遠離借貸槓桿與替人作保，特別留意「${bottomSystem}」指出的破財點。`;
    }
    if (eastStronger) {
      return `${eastLead}：收入機會有支撐，消費與投資情緒則容易起伏，建議採用「主業現金流＋自動定期定額」幫自己鎖利，大額消費先冷靜 72 小時。`;
    }
    return `${syncLead}（${weightedScore} 分）：${pb.wealth.actionTip}`;
  }

  if (dimension === "感情人際") {
    if (weightedScore >= 68 && !westStronger && !eastStronger) {
      return `${syncLead}，感情與人緣磁場相當順流（${weightedScore} 分）：${pb.love.verdictLead}——主動經營 3–5 位核心伴侶與知交，重要約定說清楚、寫下來最踏實。`;
    }
    if (eastStronger) {
      return `${eastLead}：外在桃花與社交邀約不少，內心對界線與安全感要求其實很高（留意「${bottomSystem}」），寧可慢慢觀察也別為了應酬或寂寞將就。`;
    }
    if (westStronger) {
      return `${westLead}：心裡很渴望深度理解，互動上卻容易因為步調不同產生誤會；有疑問先溫和核對事實、少靠猜心冷戰，把真心留給雙向尊重的人。`;
    }
    return `${syncLead}（${weightedScore} 分）：${pb.social.verdictLead}——減少無效應酬，把時間留給信用透明、相處舒服的人。`;
  }

  if (dimension === "壓力健康") {
    if (weightedScore < 60 || yearPressure >= 65) {
      return `近期身心負荷偏高（流年壓力 ${yearPressure}/100，留意「${bottomSystem}」提醒）：先把 23:30 前放下螢幕當成硬規定；${pb.health.actionTip}`;
    }
    if (eastStronger) {
      return `${eastLead}（壓力 ${yearPressure}/100）：表面體力還撐得住，內在神經其實容易默默疲憊，每週固定排一段不看訊息的放空時間，能有效預防倦怠。`;
    }
    return `${syncLead}（${weightedScore} 分・壓力 ${yearPressure}/100）：整體狀態算平穩，持續維持「${pb.archetypeShort}」的修復節奏——${pb.health.actionTip}`;
  }

  if (dimension === "流年轉折") {
    const retroSuffix = mercRetro ? "（目前正值水星逆行期，簽約與重要切換記得再三核對。）" : "";
    if (weightedScore >= 68 && signalType !== "矛盾信號") {
      return `${syncLead}，今年轉折偏向正向放大（${weightedScore} 分）：看準「${topSystem}」點出的順風月份果斷推進關鍵決定，同時替「${bottomSystem}」留好備案。${retroSuffix}`;
    }
    if (eastStronger) {
      return `${eastLead}：環境推著你往前換檔，心態上可以慢慢跟上——重大轉變採取「先小規模試水溫、確認順手再放大」最安心。${retroSuffix}`;
    }
    if (westStronger) {
      return `${westLead}：今年很適合先把體力、作品與資金準備好，等喜用（${xiStr}）旺月再漂亮出手變盤。${retroSuffix}`;
    }
    return `${syncLead}（${weightedScore} 分）：今年節奏適合「先穩基本盤、再小步試新局」，以「${topSystem}」為主軸漸進推進，不一次押上全部籌碼。${retroSuffix}`;
  }

  // 天賦決策
  return `${syncLead}（${weightedScore} 分）：遇到重大抉擇先依【${hdAuthority}】確認內心感受，把八成力氣集中在「${topSystem}」認證的天賦強項上；${pb.personality.actionTip}`;
}
