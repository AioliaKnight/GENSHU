/**
 * GENSHU | TAROT — 78-Card Practice Guide Database
 * Structured Daily Affirmations, Concrete Upright Actions, Reversed Repair Steps,
 * and Shadow-Work Reflection Prompts (inspired by Biddy Tarot & Holistic Tarot).
 * Strictly Zero-Emoji, 78/78 complete coverage.
 */

export interface TarotPracticeGuide {
  affirmation: string;
  uprightAction: string;
  reversedRepair: string;
  shadowQuestion: string;
}

export const TAROT_78_PRACTICE_GUIDE: Record<string, TarotPracticeGuide> = {
  // === Major Arcana (0 - XXI) ===
  "major-0": {
    affirmation: "我允許自己帶著好奇心踏出第一步，在行走中學會平衡。",
    uprightAction: "挑一件你觀望已久的小嘗試，今天內完成無痛的第一步試水溫。",
    reversedRepair: "先列出最壞情況與底線安全網，確認承擔得起再輕裝出發。",
    shadowQuestion: "我是在真正擁抱自由，還是在用「隨緣」逃避該負的責任？",
  },
  "major-1": {
    affirmation: "我已擁有展開創造所需的核心工具，此刻正是化念為行的起點。",
    uprightAction: "盤點手邊現有的三項資源，將一個構想落實成看得到的雛形。",
    reversedRepair: "先停止過度包裝與空談，挑一件最基礎的交付項目踏實做完。",
    shadowQuestion: "我哪裡正把才華拿來表演或操縱印象，而不是用在真正想創造的事上？",
  },
  "major-2": {
    affirmation: "我信任靜默裡的直覺洞察，不必急著在迷霧未散時強行定案。",
    uprightAction: "為自己留出二十分鐘無干擾的獨處，記下第一個浮現的直覺訊號。",
    reversedRepair: "別再把壓抑當成神秘，找一位值得信賴的對象誠實說出你的不安。",
    shadowQuestion: "有哪些早已看穿的真相，我因為怕打破表面和諧而選擇裝作不知道？",
  },
  "major-3": {
    affirmation: "當我先好好滋養自己，豐盛與創造力就會自然向外流動。",
    uprightAction: "用一頓好料理、一段散步或整理環境，讓感官與身體重新回到飽滿狀態。",
    reversedRepair: "收回過度操心他人的手，今天只把精力留給自己的修復與創作。",
    shadowQuestion: "我是否習慣透過無止盡付出，來換取被需要與被愛的安全感？",
  },
  "major-4": {
    affirmation: "我能建立清晰而溫和的邊界，讓秩序成為守護價值的力量。",
    uprightAction: "為最混亂的一項任務定下明確截止日、規則與優先順序。",
    reversedRepair: "檢視哪條堅持其實源於恐懼失控，練習把一個小決定授權給他人。",
    shadowQuestion: "當事情脫離我的掌控時，我內心真正害怕崩塌的是什麼？",
  },
  "major-5": {
    affirmation: "我從經典傳承中汲取智慧，同時保留獨立思考的清明。",
    uprightAction: "向一位經驗豐富的前輩請益，或重讀一本奠基領域觀念的經典。",
    reversedRepair: "辨別哪些規則早已不合時宜，允許自己用更貼近當下的方式行事。",
    shadowQuestion: "我遵守某套標準，是出於內在認同，還是只為了不被群體排斥？",
  },
  "major-6": {
    affirmation: "我選擇與內在價值一致的道路，並為所愛全心承擔。",
    uprightAction: "面對猶豫的選項，寫下哪一邊更符合三年後的自己，然後明確表態。",
    reversedRepair: "停止在兩個選項間反覆試探，先釐清自己最不能妥協的核心底線。",
    shadowQuestion: "我是不是想同時保留所有好處，結果反而讓自己卡在誰都不討好的位置？",
  },
  "major-7": {
    affirmation: "我將內在拉扯收束為一致的方向，穩健駕馭眼前的局勢。",
    uprightAction: "排除兩項分心雜訊，集中火力在未來三天內推進最關鍵的里程碑。",
    reversedRepair: "先鬆開緊握的韁繩，確認方向正確再加速，避免盲目硬衝耗竭。",
    shadowQuestion: "我此刻拚命往前衝，是為了抵達目標，還是為了逃避停下來後的空虛？",
  },
  "major-8": {
    affirmation: "真正的力量來自溫柔的定力，而非與自己或他人的硬碰硬。",
    uprightAction: "遇到挑釁或焦躁時先深呼吸三次，用平穩堅定的語氣表達界線。",
    reversedRepair: "承認自己此刻正感到脆弱或沒自信，別再用強裝沒事掩蓋疲憊。",
    shadowQuestion: "我內在最不敢被看見的衝動或恐懼，其實正渴望我如何溫柔對待？",
  },
  "major-9": {
    affirmation: "暫時退後一步並不是落後，而是為了點亮只屬於自己的內在明燈。",
    uprightAction: "關掉社群通知一晚，安靜回顧近三個月的得失，寫下三個誠實結論。",
    reversedRepair: "檢查自己是否把獨處變成了封閉與逃避，主動回覆一則關心的訊息。",
    shadowQuestion: "我是真的需要靜下來思考，還是在用孤立來躲避親密與被評價的風險？",
  },
  "major-10": {
    affirmation: "我順應週期流轉，在順境中保持謙遜，在變動中看見轉機。",
    uprightAction: "留意本週重複出現的巧合或新機會，主動順勢接住其中一個。",
    reversedRepair: "辨識哪個老循環又在重演，刻意換一個與以往不同的回應方式。",
    shadowQuestion: "如果把生命低潮看作季節更替，這個冬天正在教會我什麼？",
  },
  "major-11": {
    affirmation: "我以客觀誠實面對因果，做出對得起自己與他人的公平決定。",
    uprightAction: "把爭議拆成「事實」與「情緒」兩欄，依白紙黑字與原則處理。",
    reversedRepair: "檢視自己是否在某件事上對人嚴苛、對己寬容，勇敢補上該負的責。",
    shadowQuestion: "我在追求真正的公平，還是只想證明自己是對的那一方？",
  },
  "major-12": {
    affirmation: "當我放下徒勞的掙扎，換個視角就能看見被忽略的出路。",
    uprightAction: "對卡關的事暫停用力二十四小時，改從對方的立場重新寫一遍故事。",
    reversedRepair: "問自己這場等待是否還有意義，若只是拖延決定，今天就設下停損點。",
    shadowQuestion: "我緊抓不放的某個執念，究竟在保護我，還是在讓我持續受困？",
  },
  "major-13": {
    affirmation: "我溫柔告別已走完使命的階段，為新生騰出澄淨的空間。",
    uprightAction: "清理一件象徵過去的物品、舊習慣或無效承諾，完成一個收尾儀式。",
    reversedRepair: "誠實面對自己正在抗拒的改變，先從放掉最小的一塊依戀開始。",
    shadowQuestion: "如果不再緊抓舊身份，我其實最害怕失去哪一部分的自己？",
  },
  "major-14": {
    affirmation: "我在對立之間調和出恰如其分的節奏，讓身心回到清澈流動。",
    uprightAction: "調整今天的工作與休息比例，把過激的情緒轉化為可持續的日常步調。",
    reversedRepair: "留意最近是否走向極端（過度投入或徹底擺爛），立刻回到中間基準線。",
    shadowQuestion: "我生命中哪兩股看似衝突的需求，其實可以透過更好的配比共存？",
  },
  "major-15": {
    affirmation: "我看清欲望與執念的鎖鏈，並記得鑰匙始終握在自己手中。",
    uprightAction: "辨識一個讓你反覆耗能的誘惑或依附模式，今天刻意中斷一次慣性。",
    reversedRepair: "恭喜自己已開始覺醒，趁清醒時移除環境誘因，別考驗意志力。",
    shadowQuestion: "這段令我又愛又消耗的連結或習慣，究竟替我填補了什麼樣的匱乏？",
  },
  "major-16": {
    affirmation: "脆弱高牆的倒塌，是為了讓真實得以重見天日。",
    uprightAction: "直面那個早已搖搖欲墜的問題，主動拆解幻象而非等外力引爆。",
    reversedRepair: "別再為了保全面子硬撐快崩壞的結構，趁代價還可控時啟動重組。",
    shadowQuestion: "有哪些建立在虛假安全感上的關係或計畫，我其實早已預見它撐不久？",
  },
  "major-17": {
    affirmation: "歷經風暴之後，我的內在依然保有清澈的希望與療癒力。",
    uprightAction: "寫下三個讓你重新感到安心與被支持的小證據，慢慢重建信任感。",
    reversedRepair: "當覺得前景黯淡時，把目標縮小到「今天好好照顧自己」這一件事。",
    shadowQuestion: "我是不是因為受過傷，連值得期待的微光都不敢再伸手相信？",
  },
  "major-18": {
    affirmation: "我允許自己穿越未知的夜色，不把恐懼的投影當成既定事實。",
    uprightAction: "針對焦慮的猜測做一次事實查核，區分「確定發生的」與「腦補的」。",
    reversedRepair: "記錄昨晚的夢境或突發情緒，迷霧正在散去，別再被舊陰影牽著走。",
    shadowQuestion: "我此刻最擔心的情境，有多少是眼前現實，有多少是過去創傷的重播？",
  },
  "major-19": {
    affirmation: "我坦然展現真實的喜悅與才華，讓溫暖照亮自己與身旁的人。",
    uprightAction: "大方分享一件近期讓你驕傲的成果，或主動向夥伴表達真誠讚美。",
    reversedRepair: "別把暫時的陰雲當成永遠，回到最單純能讓你微笑的一件小事找回熱度。",
    shadowQuestion: "我是否習慣在好事發生時立刻潑自己冷水，不敢安心享受陽光？",
  },
  "major-20": {
    affirmation: "我聽見內在更深層的召喚，寬恕過去並迎向嶄新的自己。",
    uprightAction: "回顧過去一年的重要轉折，寫下你願意原諒自己的一件事並重新出發。",
    reversedRepair: "放下沒完沒了的自我批判，停止用過去的標準審判現在的你。",
    shadowQuestion: "那個一再在心底敲門的念頭，如果我不再裝作沒聽見，生活會怎麼改變？",
  },
  "major-21": {
    affirmation: "我圓滿走過這一程的歷練，帶著完整與從容邁向更高的新週期。",
    uprightAction: "為已完成的階段舉辦一個小慶祝，整理經驗清單作為下一程的起點。",
    reversedRepair: "找出那最後百分之五還沒收尾的細節，徹底結案才能真正輕盈前行。",
    shadowQuestion: "我是不是因為害怕開始新的未知，才刻意拖著最後一步不肯畢業？",
  },

  // === Wands (Fire) ===
  "wands-1": {
    affirmation: "我接住此刻燃起的靈感火花，勇敢為熱情開闢真實的入口。",
    uprightAction: "把腦中最令人興奮的想法寫成一頁草圖，並在今天跨出第一個實驗動作。",
    reversedRepair: "先釐清熱情卡住的原因是體力不足還是方向模糊，別急著否定自己。",
    shadowQuestion: "有多少次靈感降臨，我都在還沒開始前就先用「不可能」把它澆熄？",
  },
  "wands-2": {
    affirmation: "我站在高處眺望全局，既有穩健根基，也有跨出舒適圈的膽識。",
    uprightAction: "為未來半年的大方向列出兩套具體路徑，並設定第一個跨界試探點。",
    reversedRepair: "停止在沙盤推演裡無限循環，挑出最小可行方案直接下場驗證。",
    shadowQuestion: "我留在熟悉的安全城堡裡，是因為這裡最好，還是單純害怕外面的未知？",
  },
  "wands-3": {
    affirmation: "我已播下遠見的種子，帶著開闊視野迎接跨界合作與成長。",
    uprightAction: "主動聯繫一位跨領域夥伴或追蹤已送出的提案，把版圖向外延伸一步。",
    reversedRepair: "檢視進度延遲背後的瓶頸，調整預期時間表而非焦躁地全盤推翻。",
    shadowQuestion: "當船還沒靠岸時，我能不能沉住氣繼續精進，而不是半途放棄？",
  },
  "wands-4": {
    affirmation: "我值得為階段性的耕耘歡慶，在歸屬感中積蓄下一段旅程的能量。",
    uprightAction: "邀請重要夥伴或家人共聚一餐，真誠感謝這段時間彼此的支持。",
    reversedRepair: "先處理家裡或團隊裡那個懸而未決的小心結，讓安全基地重新穩固。",
    shadowQuestion: "我是否總是急著趕往下一座山，從不允許自己好好停下來慶祝？",
  },
  "wands-5": {
    affirmation: "良性切磋能磨亮我的實力，我能在嘈雜意見中看清真正焦點。",
    uprightAction: "在分歧討論裡先釐清共同目標與遊戲規則，把內耗轉成具體試煉。",
    reversedRepair: "別再把不滿吞在心裡生悶氣，也別為面子爭吵，直接把底線講明白。",
    shadowQuestion: "這場角力裡，我是真的在捍衛原則，還是在享受「非贏不可」的刺激？",
  },
  "wands-6": {
    affirmation: "我大方承接努力換來的肯定，同時不忘與同行者共享榮耀。",
    uprightAction: "把近期的成果整理成可視化案例或報告，讓關鍵決策者看見你的貢獻。",
    reversedRepair: "當外在掌聲不如預期時，回到內在標準確認自己已盡力，別讓自尊綁架行動。",
    shadowQuestion: "如果沒有觀眾鼓掌，我還願意繼續走在這條路上嗎？",
  },
  "wands-7": {
    affirmation: "我站在制高點堅守立場，以沉著與策略守護辛苦建立的成果。",
    uprightAction: "明確劃出不可退讓的核心原則，逐一拆解眼前的質疑而非同時應戰。",
    reversedRepair: "檢視哪些戰場其實不值得耗神，適時戰術性撤退能保留更多籌碼。",
    shadowQuestion: "我處處戒備、隨時準備反擊，是不是把中性回饋都誤當成了攻擊？",
  },
  "wands-8": {
    affirmation: "我乘著順風敏捷推進，讓清晰的訊息與行動精準抵達目標。",
    uprightAction: "趁勢清空積壓的回覆與待辦，把已成熟的事在四十八小時內拍板定案。",
    reversedRepair: "放慢腳步核對細節與溝通對象，避免一時求快釀成返工或誤解。",
    shadowQuestion: "我追逐高效率與快節奏，是為了推進成果，還是害怕一慢下來就感到焦慮？",
  },
  "wands-9": {
    affirmation: "歷經考驗的我依然屹立，我知道如何聰明配速走完最後一哩路。",
    uprightAction: "安排一次徹底的休息與邊界重整，只保留最必要的防線迎接收官。",
    reversedRepair: "允許自己向信得過的人求助分擔，不必一個人死扛到精疲力竭。",
    shadowQuestion: "過去的傷痕讓我築起高牆，這堵牆現在是在保護我，還是在擋住援手？",
  },
  "wands-10": {
    affirmation: "我懂得分辨真正屬於我的責任，卸下多餘重擔才能走得更遠。",
    uprightAction: "列出目前肩上的十項任務，果斷刪除兩項、委派兩項，減輕無效負荷。",
    reversedRepair: "承認「我做不完」並不可恥，今天就向主管、伴侶或自己喊停重分配。",
    shadowQuestion: "我為什麼總忍不住把別人的責任攬回自己身上，是怕出錯還是怕不被肯定？",
  },
  "wands-11": {
    affirmation: "我以初學者的熱忱探索新訊，讓每一次好奇都成為成長的火種。",
    uprightAction: "報名一堂感興趣的體驗課，或主動發出一封探索合作可能的訊息。",
    reversedRepair: "把三分鐘熱度拉回地面，挑一個小專案堅持做完七天再談下一個點子。",
    shadowQuestion: "我喜歡一直開啟新計畫，是不是因為害怕深入之後必須面對枯燥與考核？",
  },
  "wands-12": {
    affirmation: "我懷抱果敢衝勁向前突破，同時為熱情裝上穩定的導航。",
    uprightAction: "針對拖延最久的一項行動設下二十分鐘倒數，立刻開火破冰。",
    reversedRepair: "在衝動表態或做決定前強制冷靜一晚，檢查是否忽略了後勤與他人感受。",
    shadowQuestion: "我追求轟轟烈烈的瞬間快感，是否讓我錯過了需要耐心耕耘的長期果實？",
  },
  "wands-13": {
    affirmation: "我自在綻放溫暖與主見，不必討好任何人也能散發磁場。",
    uprightAction: "在今天的會議或聚會裡主動表達清晰立場，用真誠與幽默帶動氣氛。",
    reversedRepair: "收回與他人比較的視線，專注經營自己的節奏，別讓嫉妒或焦躁消耗魅力。",
    shadowQuestion: "當別人比我更耀眼時，我內心冒出的情緒正提醒我哪塊渴望還沒被滿足？",
  },
  "wands-14": {
    affirmation: "我以遠見與胸襟引領方向，將願景化為眾人願意跟隨的行動。",
    uprightAction: "向團隊或合作對象清楚勾勒未來藍圖，並親手推動最具示範性的第一步。",
    reversedRepair: "放低強勢主導的姿態，先耐心聽完異議，再決定是否微調策略。",
    shadowQuestion: "我的自信是在鼓舞身邊的人一起成長，還是在無意間壓縮了他們的空間？",
  },

  // === Cups (Water) ===
  "cups-1": {
    affirmation: "我敞開心扉接納真摯的情感與靈感，讓愛自然流進生活。",
    uprightAction: "對在乎的人說一句具體的感謝，或動筆寫下此刻心底最純粹的感動。",
    reversedRepair: "別急著向外尋求填補，先溫柔安撫自己乾涸的情緒水庫。",
    shadowQuestion: "我是否習慣築起心防，連真心靠近的善意也下意識先懷疑再推開？",
  },
  "cups-2": {
    affirmation: "我在平等與真誠的交流中建立深厚連結，彼此映照也彼此尊重。",
    uprightAction: "約一位重要對象進行一次不滑手機的專心對談，分享彼此真實近況。",
    reversedRepair: "檢視這段關係是否出現付出失衡或話沒說開，用「我覺得」開頭修補裂縫。",
    shadowQuestion: "我在關係裡是在愛真實的對方，還是在愛自己投射出來的理想倒影？",
  },
  "cups-3": {
    affirmation: "我珍惜志同道合的情誼，在真誠分享中放大彼此的喜悅。",
    uprightAction: "主動約起久違的好友或同好小組，讓支持網絡重新活絡起來。",
    reversedRepair: "減少消耗型的應酬與八卦聚會，把時間留給能讓你安心做自己的少數人。",
    shadowQuestion: "我投入熱鬧社交，是因為享受連結，還是為了掩蓋獨處時的寂寞？",
  },
  "cups-4": {
    affirmation: "我先安頓內在的倦怠，再抬頭看見早已遞到眼前的全新可能。",
    uprightAction: "給自己半天放空重開機，然後重新檢視一個你原本想拒絕的提議。",
    reversedRepair: "走出反覆咀嚼舊失落的情緒泥沼，今天刻意做一件打破日常慣性的小事。",
    shadowQuestion: "我對眼前的生活提不起勁，是因為選項不夠好，還是我根本還沒說出自己真正要什麼？",
  },
  "cups-5": {
    affirmation: "我允許自己為失去哀悼，同時記得身後仍有值得珍惜的完整。",
    uprightAction: "寫下這場遺憾帶走的東西，再寫下依然留在你生命裡的兩份珍貴資產。",
    reversedRepair: "你已經從低谷慢慢回身，今天就原諒當時無能為力的自己，往前走一步。",
    shadowQuestion: "緊盯著打翻的杯子不放，是不是讓我免於承擔重新開始的風險？",
  },
  "cups-6": {
    affirmation: "我從溫暖記憶中汲取純真力量，讓善意照亮此刻而非困於往昔。",
    uprightAction: "重溫一首童年喜歡的歌或聯繫一位老友，找回單純不計較的快樂。",
    reversedRepair: "溫柔對過去說聲謝謝並道別，把目光拉回今天就能創造的新回憶。",
    shadowQuestion: "我懷念過去，是因為那段時光真的完美，還是因為眼前的成長讓人想逃回安全區？",
  },
  "cups-7": {
    affirmation: "我欣賞豐富想像力，同時用清醒的標準挑選出真正值得投入的夢。",
    uprightAction: "把腦中的五個願望寫在紙上，刪到只剩一個本季真正願意付代價執行的目標。",
    reversedRepair: "停止在完美幻想裡徘徊，今天用最小成本測試其中一個想法的現實可行性。",
    shadowQuestion: "我保留這麼多漂亮選項不肯落實，是不是怕選了之後發現現實不如想像迷人？",
  },
  "cups-8": {
    affirmation: "我有勇氣離開已不再滋養靈魂的現狀，去追尋更深的真實意義。",
    uprightAction: "誠實評估一項讓你長期食之無味的投入，擬定體面退場的過渡步驟。",
    reversedRepair: "問清自己留下的理由是愛還是不甘心，別讓沉沒成本綁架未來三年。",
    shadowQuestion: "我不斷想離開某種狀態，是因為它真的不適合，還是每當關係變深我就想逃？",
  },
  "cups-9": {
    affirmation: "我心懷感恩地享受當下的豐足，讓內在滿足成為吸引好事的磁場。",
    uprightAction: "認真犒賞自己一件期待已久的小心願，全心體驗「已經很好」的飽滿感。",
    reversedRepair: "檢查自己是否靠消費、甜食或外在炫耀來填補內在空洞，回到真正的心靈需求。",
    shadowQuestion: "當外在條件都達標了卻仍覺得不夠，我心底真正渴望被滿足的是什麼？",
  },
  "cups-10": {
    affirmation: "我用心經營日常裡的和諧與歸屬，讓愛在平凡日子裡長久閃耀。",
    uprightAction: "主動為家人或伴侶做一件貼心小事，表達你對這份共同生活的珍惜。",
    reversedRepair: "放下「必須看起來很完美」的家庭劇本，誠實溝通彼此的疲憊與界線。",
    shadowQuestion: "我追求的幸福畫面，是發自內心的渴望，還是外界定義的標準範本？",
  },
  "cups-11": {
    affirmation: "我珍視內心柔軟的直覺與想像，用真誠溫柔的方式表達感受。",
    uprightAction: "把一個突如其來的創意或思念立刻付諸表達，發一則真摯的問候或畫張草圖。",
    reversedRepair: "區分直覺提醒與過度敏感的腦補，先求證事實再決定要不要受傷。",
    shadowQuestion: "當我覺得自己很脆弱時，我是選擇真誠表達，還是躲進玻璃心裡等人猜？",
  },
  "cups-12": {
    affirmation: "我懷抱浪漫理想與美感前行，並用一致的行動守護每一份承諾。",
    uprightAction: "為重要的人或熱愛的創作安排一次有儀式感的專屬時光。",
    reversedRepair: "少說華麗承諾、多做一件說到做到的小事，讓對方看見你的穩定可靠。",
    shadowQuestion: "我是真的愛上眼前的現實對象，還是只沉醉在「戀愛與被崇拜」的氛圍裡？",
  },
  "cups-13": {
    affirmation: "我擁有深沉的共情與直覺，同時為自己的心留住清澈的容器邊界。",
    uprightAction: "傾聽他人時保持溫柔在場，結束後記得做個小動作把對方的情緒還給對方。",
    reversedRepair: "停止吸收全場的情緒壓力，今天果斷婉拒一個讓你內耗的情感索求。",
    shadowQuestion: "我總是先照顧別人的感受，是不是因為說出自己的需求讓我覺得愧疚？",
  },
  "cups-14": {
    affirmation: "我在風浪之中依然保持情緒沉穩，以成熟與慈悲守護所愛之人。",
    uprightAction: "面對緊繃局面先穩住自己的語氣，成為現場最讓人安心的定海神針。",
    reversedRepair: "別把壓抑當成成熟，找個安全出口釋放積壓已久的委屈與怒氣。",
    shadowQuestion: "我為了維持「情緒穩定」的形象，把多少真實感受鎖進了看不見的暗室？",
  },

  // === Swords (Air) ===
  "swords-1": {
    affirmation: "我以清明洞見切開迷霧，用誠實與精準的語言做出明智抉擇。",
    uprightAction: "用三句話寫清楚你對眼前難題的核心結論，並直接與關鍵對象對齊。",
    reversedRepair: "資訊還不齊全時先別急著下重話，把模糊假設一一列出來查證。",
    shadowQuestion: "我手握「真相與邏輯」這把利劍，是在釐清問題，還是在無意間刺傷對方？",
  },
  "swords-2": {
    affirmation: "我願意摘下眼罩直視事實，在理性與直覺平衡後做出選擇。",
    uprightAction: "為拖延已久的兩難設下四十八小時決策期限，列出兩邊各自的真實代價。",
    reversedRepair: "資訊過載只會加劇癱瘓，先剔除兩個次要條件，把選擇縮回最核心原則。",
    shadowQuestion: "我說自己「還沒想清楚」，其實是不是早已知道答案，只是不敢面對後果？",
  },
  "swords-3": {
    affirmation: "我允許心痛被真實看見，因為誠實穿越傷痛才是徹底療癒的起點。",
    uprightAction: "不壓抑也不美化，把讓你受傷的事完整寫下來，給自己一段純粹的修復期。",
    reversedRepair: "別再反覆重播傷人的對話，練習把注意力移回今天能照顧自己的三個步驟。",
    shadowQuestion: "這道心傷除了帶來疼痛，同時揭開了哪一個我早該看清的真相？",
  },
  "swords-4": {
    affirmation: "刻意停機休養不是浪費時間，而是讓心智重獲銳利的最佳投資。",
    uprightAction: "今晚提早一小時遠離螢幕，不規劃、不復盤，單純讓大腦徹底放空睡眠。",
    reversedRepair: "留意身心發出的過勞警報，別等到被迫倒下才肯按下暫停鍵。",
    shadowQuestion: "我一停下來就覺得焦慮愧疚，是不是把「忙碌程度」錯當成了自我價值？",
  },
  "swords-5": {
    affirmation: "我選擇贏得長遠的尊重與平靜，而非一場兩敗俱傷的口舌之爭。",
    uprightAction: "在一場無謂的爭辯裡主動退一步止損，把精力留給真正有建設性的戰場。",
    reversedRepair: "若過去因意氣用事留下裂痕，願意先釋出務實善意或乾脆放下怨念翻頁。",
    shadowQuestion: "即使最後證明我是對的，卻輸掉了信任與關係，這場勝利真的值得嗎？",
  },
  "swords-6": {
    affirmation: "我帶著過往淬鍊出的智慧，平靜渡向更開闊安穩的新彼岸。",
    uprightAction: "制定一份務實的過渡清單，先離開持續內耗的環境或溝通模式。",
    reversedRepair: "檢視是什麼未了的情緒或舊行李拖慢了離岸腳步，逐件鬆手放下。",
    shadowQuestion: "我雖然想換個新環境，但有沒有把製造舊問題的慣性也一起帶上了船？",
  },
  "swords-7": {
    affirmation: "我善用機智與策略避開硬碰硬，同時守住誠信與內心的坦蕩。",
    uprightAction: "檢視手頭工作有無更省力的巧思解法，同時確認不傷害合作夥伴的信任。",
    reversedRepair: "若有隱瞞或走捷徑留下的隱患，趁早主動攤牌補救，避免雪球越滾越大。",
    shadowQuestion: "我選擇繞路或保留資訊，是出於聰明的自我保護，還是在逃避正面負責？",
  },
  "swords-8": {
    affirmation: "困住我的往往不是外在鐵籠，而是過時的恐懼信念；我隨時能鬆綁前行。",
    uprightAction: "寫下三個「我不能／沒辦法」的念頭，逐條找出一個可立刻驗證的反例。",
    reversedRepair: "你已開始看見出口，今天就主動跨出最小的一步，證明自己並非無力。",
    shadowQuestion: "留在「受害者與無奈」的位置上，是否暗中替我免除了做決定與承擔失敗的壓力？",
  },
  "swords-9": {
    affirmation: "我看見深夜焦慮只是大腦的過度警報，我能把自己溫柔帶回當下。",
    uprightAction: "睡前把所有擔憂寫進紙本清單並闔上，明早白天才決定處理哪一項。",
    reversedRepair: "別再獨自吞下自責與恐慌，找一位專業人士或摯友把心頭重石說出口。",
    shadowQuestion: "我反覆折磨自己的那個最壞假設，過去究竟發生過幾次？",
  },
  "swords-10": {
    affirmation: "最深的黑夜已抵達盡頭，我徹底放下無效掙扎，迎接破曉新生。",
    uprightAction: "承認某條舊路確實走到終點，乾脆結案止損，把明天留給全新起點。",
    reversedRepair: "傷痛正在結痂復原，別再回頭揭開舊傷口，專心重建新的生活秩序。",
    shadowQuestion: "如果這件事已經不可能再更糟，那麼我此刻最值得放下的包袱是什麼？",
  },
  "swords-11": {
    affirmation: "我保持敏銳觀察與求知欲，以客觀求證取代道聽塗說。",
    uprightAction: "對感興趣的議題做一次扎實資料蒐集，並提出兩個切中要害的好問題。",
    reversedRepair: "收起過度防衛與尖酸吐槽，先核實訊息來源再發表評論。",
    shadowQuestion: "我急著挑出別人的邏輯漏洞，是因為追求真理，還是為了掩飾自己的不安？",
  },
  "swords-12": {
    affirmation: "我以果斷清晰的行動直指核心，同時記得顧及同行者的節奏。",
    uprightAction: "針對懸而未決的瓶頸拿出具體方案，用乾淨俐落的溝通一次解決。",
    reversedRepair: "按下發送鍵前停十秒，把帶刺的字眼改寫成對事不對人的建設性回饋。",
    shadowQuestion: "我追求一針見血的痛快，是否讓本來可以合作的人變成了防備的對手？",
  },
  "swords-13": {
    affirmation: "我以清明智慧劃出尊重彼此的界線，誠實而不失溫度。",
    uprightAction: "針對一項模糊的要求給出明確的「是」或「否」，不再委屈自己含糊應付。",
    reversedRepair: "檢查自己是否因為怕再受傷而變得過於冰冷，允許溫柔與理性並存。",
    shadowQuestion: "我用理性與獨立武裝自己時，有沒有順手把真正值得靠近的人也擋在門外？",
  },
  "swords-14": {
    affirmation: "我以宏觀客觀的專業視野做出判斷，讓原則與公信力成為最強後盾。",
    uprightAction: "針對複雜決策建立一套透明評分標準，用數據與邏輯說服各方。",
    reversedRepair: "在展現權威與專業之餘，主動詢問執行者的真實困難，避免流於高高在上。",
    shadowQuestion: "當我完全交由大腦裁決時，是不是忽略了心底那個更溫柔也更真實的聲音？",
  },

  // === Pentacles (Earth) ===
  "pentacles-1": {
    affirmation: "我以務實踏實的雙手接住現實契機，細心灌溉出長久豐盛。",
    uprightAction: "針對剛出現的財務、工作或健康好機會，今天建立一個具體可追蹤的執行表。",
    reversedRepair: "檢視機會是否因準備不足或拖延而流失，先補齊最基本的一項硬實力。",
    shadowQuestion: "當一份需要耐心耕耘的好機會遞到面前時，我準備好為它付出時間了嗎？",
  },
  "pentacles-2": {
    affirmation: "我在多重任務與變化中保持彈性節奏，從容調整重心而不慌亂。",
    uprightAction: "重排本週行事曆，把兩項非緊急事項往後挪，保留緩衝帶給關鍵項目。",
    reversedRepair: "別再同時拋接五顆球，今天就挑出最重要的一顆握緊，其他先暫緩。",
    shadowQuestion: "我把行程塞滿來回奔波，是環境所逼，還是我不敢對次要請求說不？",
  },
  "pentacles-3": {
    affirmation: "我尊重專業分工與職人精神，在精益求精的合作中打造代表作。",
    uprightAction: "主動邀請一位不同專長的夥伴檢視你的作品，吸收一次高品質的專業回饋。",
    reversedRepair: "檢查團隊裡是否權責不清或標準不一，先對齊驗收規格再繼續埋頭苦幹。",
    shadowQuestion: "我習慣自己硬撐做完全部細節，是因為別人不夠好，還是我不信任合作？",
  },
  "pentacles-4": {
    affirmation: "我懂得穩健守成，也明白讓資源適度流動才能帶來真正的安全感。",
    uprightAction: "盤點一筆儲蓄或核心資產配置，同時劃出一小筆預算投資自我成長或回饋。",
    reversedRepair: "檢視最近是過度緊縮焦慮，還是報復性消費失控，重新建立安心的收支比例。",
    shadowQuestion: "我緊抓金錢、頭銜或關係不放，究竟是在累積實力，還是在對抗內心的匱乏恐懼？",
  },
  "pentacles-5": {
    affirmation: "即使身處資源吃緊的寒冬，支持與微光其實就在轉角伸手可及處。",
    uprightAction: "別獨自硬扛，今天就主動聯繫一位能提供實質建議或資源的夥伴求助。",
    reversedRepair: "最困頓的時期已過，盤點手邊正在回溫的小進展，逐步重建財務與身心底氣。",
    shadowQuestion: "我是不是因為自尊心作祟，寧願在門外挨凍也不肯推開那扇亮著燈的門？",
  },
  "pentacles-6": {
    affirmation: "我在給予與接收之間保持健康平衡，讓善意與價值雙向循環。",
    uprightAction: "檢視一段合作或財務往來是否對等，大方回饋值得的人，也坦然接受他人幫助。",
    reversedRepair: "停止附帶條件的討好式付出，也別接受會讓你失去自主權的過度饋贈。",
    shadowQuestion: "我總是站在「施予者」的高位，是不是因為害怕成為需要被幫助的一方？",
  },
  "pentacles-7": {
    affirmation: "我信任複利與時間的沉澱，在耐心等待中定期檢視並微調耕作方式。",
    uprightAction: "盤點投入三個月以上的計畫，量化已累積的隱性成果，決定加碼或調整策略。",
    reversedRepair: "別因短期沒看到爆發就急著拔苗助長，也別繼續把時間浪費在毫無回饋的荒地。",
    shadowQuestion: "我現在的不耐煩，是因為方向真的錯了，還是單純還沒熬過累積期？",
  },
  "pentacles-8": {
    affirmation: "我享受專注打磨技藝的平靜心流，把每一個日常細節做到無可取代。",
    uprightAction: "挑選一項核心技能，安排九十分鐘不受打擾的刻意練習，專注修好一個細節。",
    reversedRepair: "避免陷入為忙而忙的完美主義死胡同，先確認方向正確再打磨細節。",
    shadowQuestion: "我埋頭苦幹追求零失誤，是出於熱愛專業，還是想用「很努力」逃避更高層次的選擇？",
  },
  "pentacles-9": {
    affirmation: "我憑藉自律與實力贏得從容獨立，安心享受自己親手打造的豐盛花園。",
    uprightAction: "為自己安排一段高品質的獨享時光，盤點目前讓你感到經濟與精神自主的支柱。",
    reversedRepair: "檢視是否為了維持體面而過度透支，或把安全感全押在單一依賴來源上。",
    shadowQuestion: "當我已經足夠獨立時，我願意在保有自我的前提下，讓別人走進我的花園嗎？",
  },
  "pentacles-10": {
    affirmation: "我以長遠眼光累積穩固基業，讓智慧、資產與善意得以世代傳承。",
    uprightAction: "為未來三到五年的財務、健康或家庭藍圖做一次盤點，補上一塊長線保障。",
    reversedRepair: "釐清家族期待或金錢觀念帶來的隱形壓力，在尊重傳統與活出自我間找到平衡。",
    shadowQuestion: "除了帳面數字與外在成就，我最想留給未來自己與所愛之人的無形資產是什麼？",
  },
  "pentacles-11": {
    affirmation: "我以謙遜踏實的初學者姿態深耕技能，為長遠價值打下紮實地基。",
    uprightAction: "選定一門能長期變現的實務技能，今天完成第一份看得見的練習筆記或作品。",
    reversedRepair: "停止只收藏教學卻不動手做的拖延，把學習清單砍到只剩一項立刻實作。",
    shadowQuestion: "我說自己「還沒準備好開始」，其實是在等完美時機，還是害怕初期作品不夠好看？",
  },
  "pentacles-12": {
    affirmation: "我以穩健可靠的步伐日拱一卒，讓時間成為最忠實的盟友。",
    uprightAction: "把大目標拆成每天都能完成的固定微習慣，今天紮實打勾不求花俏。",
    reversedRepair: "檢視是否陷入墨守成規與過度保守，為固定流程加入一個小實驗保持活力。",
    shadowQuestion: "我堅持照舊方法慢慢做，是因為它最穩妥，還是因為懶得面對改變的不適？",
  },
  "pentacles-13": {
    affirmation: "我以務實溫厚的力量照顧自己與所愛，讓生活處處充滿踏實美感。",
    uprightAction: "整理一個常待的生活角落並準備一份營養餐食，把照顧別人的細心也分給自己。",
    reversedRepair: "別再為了照料所有人而把自己的休息與預算排在最後，今天先把自己放第一順位。",
    shadowQuestion: "當我把所有日常打理得井井有條時，我內心有沒有一塊渴望被別人呵護的柔軟？",
  },
  "pentacles-14": {
    affirmation: "我以從容格局駕馭資源與風險，讓所經之處都走向穩健繁榮。",
    uprightAction: "用經營者的高度審視本季投入產出比，把資源集中到最具長期複利的關鍵項目。",
    reversedRepair: "警惕過度看重數字控制而忽略人情與彈性，適度放手讓團隊擁有試錯空間。",
    shadowQuestion: "我用務實與成就築起堅固城堡，但這座城堡裡是否還留有純粹玩樂與冒險的空間？",
  },
};

export function getTarotPracticeGuide(cardId: string): TarotPracticeGuide | null {
  return TAROT_78_PRACTICE_GUIDE[cardId] ?? null;
}
