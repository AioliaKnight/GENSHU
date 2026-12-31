/**
 * Vernacular Narrative & Anti-Template Synthesis Database (白話敘事與反套版語境庫)
 * Provides chart-specific, human, plain-language prose across all 10 Day Masters,
 * 5 Watch Elements, Annual Postures, and East-West Cross-Verification Tiers.
 * Zero fill-in-the-blank boilerplate across distinct birth charts.
 */

import type { ElementName } from "../types";

export interface DayMasterVernacularProfile {
  stem: string;
  element: ElementName;
  nickname: string;
  /** Distinct, vivid plain-language personality opener */
  buildPersonalitySummary: (userName: string, ascSign: string, mingStar: string, archetype: string) => string;
  /** Everyday relatable behavioral portrait */
  everydayPortrait: string;
  /** Distinct career framing */
  buildCareerSummary: (patternName: string, mcSign: string) => string;
  /** Distinct, realistic career action playbook */
  buildCareerScenario: (topMonthsText: string, primaryIndustry: string) => string;
  /** Distinct cashflow & risk playbook */
  buildWealthScenario: (isStrong: boolean, topMonthsText: string, lowMonthsText: string) => string;
  /** Distinct love & intimacy opening */
  buildLoveSummary: (spouseStars: string, primaryXi: ElementName) => string;
  /** Distinct conflict de-escalation script */
  buildLoveScenario: (moonSign: string) => string;
  /** Distinct social & networking opening */
  buildSocialSummary: (travelStars: string, friendsStars: string, primaryXi: ElementName) => string;
  /** Distinct networking & partner vetting habit */
  buildSocialScenario: (primaryXi: ElementName) => string;
  /** Distinct blind-spot chapter opener for Master Overview */
  blindSpotLead: string;
  /** Additional vivid everyday-metaphor blind-spot variants */
  blindSpotLeads?: readonly string[];
  /** Distinct breakthrough strategy opener for Master Overview */
  strategyLead: string;
  /** Additional vivid everyday-metaphor strategy variants */
  strategyLeads?: readonly string[];
}

export const DAY_MASTER_VERNACULAR_DB: Record<string, DayMasterVernacularProfile> = {
  甲: {
    stem: "甲",
    element: "木",
    nickname: "參天大樹型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}給人的第一印象帶著【上升${asc}】的節奏，紫微【${ming}】坐命更添骨氣，骨子裡是標準的【甲木・${arch}】——你習慣自己扛起大樑、把事情從零拉拔成型，最受不了在沒方向感的環境裡原地打轉。`,
    everydayPortrait:
      "平常做事講求「師出有名」，一旦認定目標就會默默把最硬的骨頭啃下來；但若旁人只給模糊指令或反覆推翻原則，你的耐心會斷得很快。",
    buildCareerSummary: (pat, mc) =>
      `你的職涯爆發點在於「從頭帶出一條新線」——把【${pat}】的決斷力放進【天頂${mc}】的專業舞台，最適合當開荒主管、產品負責人或獨立顧問，而不是只幫別人補洞的救火隊。`,
    buildCareerScenario: (topM, ind) =>
      `想拉高薪資或拿下主導權，別只寫「我做了哪些事」，而是把你在「${ind}」裡從 0 到 1 建起來的制度、客戶或專案寫成案例簡報，挑【${topM}】直接向決策者提案，要求對應的職權與分潤。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你賺錢靠的是「大局眼光＋主動開局」，最怕順風時把所有現金都壓進同一個新計畫。建議把核心資產與創業／投資預算切開：固定留 40% 放高流動安全墊，波段加碼集中在【${topM}】，【${lowM}】只收帳不開新坑。`
        : `你適合「靠專業名聲換穩定溢價」而非孤注一擲。先把每月固定結餘自動轉入長期指數或收息底倉，把週轉金與生活費完全分帳；【${lowM}】絕不替人作保或提前墊款。`,
    buildLoveSummary: (sp, xi) =>
      `在親密關係裡，你其實很護短、也很願意為另一半遮風擋雨，只是嘴上不太會撒嬌——【甲木】配夫妻宮【${sp}】代表你需要的是能並肩成長、懂你扛壓辛苦的伴侶，命局帶【${xi}】氣場的人最能接住你。`,
    buildLoveScenario: (moon) =>
      `起爭執時，你容易直覺進入「講道理、下結論」模式，反而讓對方覺得不被理解。下次卡住時先停一句：「我先聽你說完真正的感受，我們不急著現在判對錯」（照顧月亮${moon}的節奏），衝突往往五分鐘就降溫。`,
    buildSocialSummary: (tr, fr, xi) =>
      `你的人脈全憑「說話算話、關鍵時刻扛得住」累積口碑，無須靠無效應酬維繫——遷移宮【${tr}】配交友宮【${fr}】，真正會拉你一把的是欣賞你格局的前輩與【${xi}】行實力派夥伴。`,
    buildSocialScenario: (xi) =>
      `拓展人脈時把力氣省下來：每季只需主動約 3 位在【${xi}】領域深耕的前輩或同行喝咖啡，先分享一個你最近踩過的實戰坑與解法，這種真誠交換比參加十場名片交換會都管用。`,
    blindSpotLead:
      "甲木實力向來過硬，最常吃虧在於「習慣一個人硬扛、寧折不彎」，等到筋疲力盡才驚覺早該分工或止損。",
    blindSpotLeads: [
      "你就像那棵永遠擋在最前面的大樹，風吹來先自己頂著，卻忘了樹根也需要透氣跟隊友幫忙扶。",
      "甲木不怕事情難，就怕明明這段路已經不通了還想靠毅力硬穿——提早轉彎不是認輸，是保住樹幹。",
      "平常你最容易栽在「覺得別人做不夠快，乾脆自己全包」，最後累壞自己又壓縮了團隊成長。",
      "你的骨氣是王牌，但在不值得硬碰的場面若不肯彎半度，反而容易把力氣白耗在面子戰上。",
    ],
    strategyLead:
      "甲木要放大勝率，關鍵在於「借勢而不蠻幹」——把力氣集中在真正長得出大樹的主幹道，多餘的枝節該剪就剪。",
    strategyLeads: [
      "把力氣當成灌溉水，先澆透最值錢的那一棵主樹，別讓十件瑣事把你的時間吸乾。",
      "甲木真正起飛的時刻，往往是你終於學會把雜務交給夥伴、自己專心看方向與拿大單的那天。",
      "選舞台比硬拚工時重要十倍：站進願意給自主空間的沃土，你的成長曲線會自己拉起來。",
      "每季像園丁修枝一樣刪掉兩件沒前景的舊包袱，主幹自然會越長越挺拔。",
    ],
  },
  乙: {
    stem: "乙",
    element: "木",
    nickname: "藤蔓巧勢型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}表面看起來溫和好相處（【上升${asc}】配【${ming}】），內心其實極有韌性與盤算，屬於典型的【乙木・${arch}】——你懂得看風向、借力使力，很少跟人硬碰硬，卻能在不知不覺中把局勢盤活。`,
    everydayPortrait:
      "你在群體裡很會讀空氣，能快速察覺別人的真實需求；但也因為太在意氣氛與和諧，常把委屈吞進肚子裡，直到忍無可忍才突然抽身。",
    buildCareerSummary: (pat, mc) =>
      `你最強的職場武器是「整合資源與精準切入」——把【${pat}】的靈活度結合【天頂${mc}】的能見度，極適合做策略合作、品牌編輯、高客單顧問或跨部門樞紐，靠巧勁贏過死拚工時的人。`,
    buildCareerScenario: (topM, ind) =>
      `準備談條件或轉型前，先盤點你手邊「別人沒有的跨界資源或客戶信任」，把自己在「${ind}」串聯上下游的價值量化，選在【${topM}】提出合作或晉升方案，順水推舟拿下主場。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你很擅長嗅到市場縫隙與副業機會，但也容易因為點子太多讓資金分散。把資金收斂成「主力複利盤＋最多兩條靈活衛星線」，【${topM}】順勢收割，【${lowM}】把零散小項目收攏成現金。`
        : `對你來說，財務安全感來自「多點穩健現金流＋絕不跟風追高」。設定每月自動扣款累積底倉，大筆開銷或親友借貸一律先睡一晚再答覆，【${lowM}】守住本金就是贏。`,
    buildLoveSummary: (sp, xi) =>
      `你談感情很細膩，會記得對方隨口提過的小細節，但同時也非常需要情緒回應——【乙木】配夫妻宮【${sp}】說明你最怕冷暴力與敷衍，遇上能給穩定依靠、帶【${xi}】氣場的伴侶會越處越甜。`,
    buildLoveScenario: (moon) =>
      `當你覺得委屈時，別用「沒事啦、都可以」帶過，因為月亮【${moon}】其實會在心裡默默扣分。試著直接說出一個具體請求：「我今天有點累，希望你先抱我一下／幫我處理這件事，不用馬上給建議。」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你天生自帶親和力與橋樑體質，遷移宮【${tr}】加上交友宮【${fr}】，讓你很容易結識不同圈層的貴人；真正能幫你放大格局的是做事俐落、補你【${xi}】行氣場的實戰派搭檔。`,
    buildSocialScenario: (xi) =>
      `你人緣好，最怕的反而是一堆「只來傾倒情緒或白嫖建議」的消耗型社交。把時間留給願意雙向互助、在【${xi}】領域有實際產出的核心圈，該說「最近排程滿了」時就微笑婉拒。`,
    blindSpotLead:
      "乙木嗅覺敏銳，真正容易拖累節奏的是「顧慮太多人情與面子」，明明早就察覺不對勁，卻總拖到最後才肯劃清界線。",
    blindSpotLeads: [
      "你很會幫大家鋪台階，但偶爾鋪著鋪著就把自己的退路也讓掉了——該講不的時候溫柔直說反而最省事。",
      "乙木像敏銳的氣象雷達，早就聞到要下雨，卻常因為怕掃興而沒先撐起傘。",
      "太想讓每個人都舒服，最後最委屈的往往是你自己；適度讓場面有點小尷尬其實沒那麼可怕。",
      "機會多、人脈廣是你的天賦，最怕在幾個差不多好的選項裡遲遲不挑，讓最佳窗口悄悄溜走。",
    ],
    strategyLead:
      "乙木的致勝之道在於「柔中帶剛、先選對大樹再向上攀」——挑對平台與合夥人，你的每一分努力都會被放大數倍。",
    strategyLeads: [
      "別跟硬漢比誰力氣大，你最擅長的是把資源串在一起，借對方的舞台長出自己的果實。",
      "先確認誰值得長期並肩，再投入你的細心與巧勁——選對樹，藤蔓不用拚命長也能摸到陽光。",
      "把「配合度高」升級成「不可取代的橋樑角色」，合作時記得先講好自己的位置與回報。",
      "遇上卡局不必正面撞牆，像水邊的草一樣順著空隙繞過去，往往比誰都先抵達終點。",
    ],
  },
  丙: {
    stem: "丙",
    element: "火",
    nickname: "烈陽開創型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}一出場就很有存在感，【上升${asc}】加上【${ming}】坐命，內核是熱血直率的【丙火・${arch}】——你藏不住話、討厭拐彎抹角，只要燃起熱情就能帶動整個團隊，但沒電時也會突然想躲起來安靜。`,
    everydayPortrait:
      "你對待朋友大方、看事情抓大放小，願意第一個跳出來扛場面；只是急性子一上來，容易在細節還沒驗收完前就先把承諾喊滿。",
    buildCareerSummary: (pat, mc) =>
      `你天生需要「能被看見、能點燃別人的舞台」——把【${pat}】的爆發力對準【天頂${mc}】的專業定位，靠公開影響力、業務開拓、教學領導或品牌曝光賺高溢價，遠勝待在封閉角落當螺絲釘。`,
    buildCareerScenario: (topM, ind) =>
      `在【${topM}】這幾個能量高峰月，主動爭取上台簡報、新品發表或關鍵客戶提案的機會；把「${ind}」裡最拿手的成果做成看得見的案例作品，同時找一位細心搭檔幫你把關合約與收尾細節。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你賺錢有爆發力，但花錢與投資也容易憑一時豪氣或 FOMO 加碼。每次進帳大筆獎金或獲利，當天就先抽 30% 轉進「看不到、領不出」的長期帳戶，【${lowM}】嚴禁衝動下單或為面子買單。`
        : `你的財運走「名氣帶財、專業換單」路線，不適合天天盯盤殺進殺出。把錢留在主業升級與穩健資產上，建立「大額支出 72 小時冷靜期」，就能把賺到的錢真正留下來。`,
    buildLoveSummary: (sp, xi) =>
      `愛上一個人時你會毫不保留地給出熱度與偏愛，但你同樣期待對方真誠回應——【丙火】配夫妻宮【${sp}】代表你最受不了猜心遊戲與冷嘲熱諷，能懂你赤子之心、又帶【${xi}】氣場穩住節奏的伴侶最長久。`,
    buildLoveScenario: (moon) =>
      `吵架時你的語氣容易一下子衝太快，說出其實不忍心的重話。感覺火氣上來（月亮${moon}開始躁動）時，直接先喊暫停：「我現在語氣太急怕傷到你，我去喝杯水十分鐘後再好好講」，能救回九成不必要的裂痕。`,
    buildSocialSummary: (tr, fr, xi) =>
      `你的感染力讓你走到哪都不缺朋友，遷移宮【${tr}】配交友宮【${fr}】顯示你越往外走、越常公開分享，越容易吸來關鍵貴人；重點是篩選出做事沉穩、帶【${xi}】氣場能幫你踩煞車的長期戰友。`,
    buildSocialScenario: (xi) =>
      `別把每個聊得來的酒肉朋友都當成合夥人。真正值得深交的對象，先從一個小專案合作測試對方履約度；多把時間留給【${xi}】行務實圈層，你會少踩一半人情坑。`,
    blindSpotLead:
      "丙火向來不缺舞台與機會，真正要防的是「熱度上頭時答應太快、細節尚未驗收就先衝」，導致後期得花雙倍心力善後。",
    blindSpotLeads: [
      "你像打開大火的快炒鍋，香氣瞬間衝出來，但也最怕一個興奮忘了關火，讓收尾多花一倍力氣擦盤子。",
      "丙火最容易在心情最好的那天一口氣答應三件事，兩週後才發現行事曆塞到連喘口氣都難。",
      "話講得太亮、承諾開得太滿，短期氣氛超好，長期卻會變成壓在肩上的隱形帳單。",
      "別讓一時沒被回應的失落蓋過判斷——你的價值從不取決於眼前那一兩個人懂不懂欣賞。",
    ],
    strategyLead:
      "丙火要從一時耀眼變成常青贏家，秘訣是「熱血開局、冷靜收尾」——把衝勁留給旺月主戰場，平常靠制度替你守住戰果。",
    strategyLeads: [
      "點完火之後記得把交棒給清單跟鬧鐘，你只負責把核心舞台照亮，繁瑣善後交給流程去跑。",
      "把熱度集中在最值得投資的一件事上，少替無關緊要的雜事消耗你的聚光燈電量。",
      "順風時多累積可重複使用的口碑與代表作，入夜降溫時一樣有穩定收入幫你保溫。",
      "每次想衝刺前先睡一覺確認數字與退路，保留九成熱情加上一成煞車，你的勝率高得驚人。",
    ],
  },
  丁: {
    stem: "丁",
    element: "火",
    nickname: "燭光洞察型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}外在帶著【上升${asc}】與【${ming}】的氣韻，內裡卻是極度敏銳細緻的【丁火・${arch}】——你不靠大聲喧嘩刷存在感，但看人看事往往一針見血，腦中總有一盞不熄的小燈在反覆推演細節。`,
    everydayPortrait:
      "你對美感、語氣和人心變化特別有感，擅長在混亂裡找到唯一關鍵線索；只是深夜容易想太多，把別人的無心之言在腦海裡重播好幾遍。",
    buildCareerSummary: (pat, mc) =>
      `你的職涯護城河是「深度專精與精準洞察」——把【${pat}】的鑽研力結合【天頂${mc}】的專業招牌，非常適合走高門檻技術、內容策劃、顧問診斷、設計美學或小而美的精品商業模式。`,
    buildCareerScenario: (topM, ind) =>
      `與其跟人比拼誰聲音大，不如在【${topM}】前打磨出一份讓同行也服氣的深度作品或解決方案；在「${ind}」裡用精準診斷取代泛泛推銷，客戶自然會為你的稀缺眼光付高價。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你對趨勢轉折很敏感，研究透徹的領域往往能抓到漂亮波段；唯一要防的是「想太多錯失賣點」或情緒焦慮時亂換標的。設定好停利停損數字，【${topM}】按計畫執行，【${lowM}】減少看盤頻率。`
        : `你適合「精選少數高勝率標的＋穩定專業收入」的安靜致富法。把自動儲蓄比例拉高，遠離吵雜的短線明牌群組，把心力放在提升單小時專業報價上最划算。`,
    buildLoveSummary: (sp, xi) =>
      `你對感情極重「靈魂默契與情緒安全感」，表面淡定、內心其實愛得很深——【丁火】配夫妻宮【${sp}】提醒你，找一個情緒穩定、願意傾聽你內心世界、且補【${xi}】氣場的伴侶，比外在條件更重要。`,
    buildLoveScenario: (moon) =>
      `心裡有疙瘩時，你容易選擇沉默觀察、等對方自己猜到，結果讓月亮【${moon}】越憋越委屈。練習用不帶指責的開場白：「剛才那句話讓我有點在意，我可以確認一下你的意思嗎？」把心結當天解開。`,
    buildSocialSummary: (tr, fr, xi) =>
      `你偏好「小圈子深交」，遷移宮【${tr}】配交友宮【${fr}】顯示你的貴人幾乎都在深度對話與專業交流中出現——只要遇上三觀契合、帶【${xi}】行務實氣場的知音，往往一拍即合、合作多年。`,
    buildSocialScenario: (xi) =>
      `不用勉強自己去當派對焦點。每個月挑選 1–2 位你真心佩服的【${xi}】領域行家做一對一深聊，或持續發表你的深度觀點，對的人會順著你的光找上門。`,
    blindSpotLead:
      "丁火洞察力極深，最常耗損能量的習慣在於「事情尚未發生就先在腦內推演十種最壞劇本」，把原本該拿去落地的火力先內耗掉一半。",
    blindSpotLeads: [
      "你就像深夜還開著十盞小燈的書桌，腦子轉不停其實不是為了找答案，而是怕自己漏掉任何一絲變數。",
      "丁火看得太透，有時對方只隨口講一句，你心裡已經幫整段關係拍完悲喜劇預告片。",
      "因為習慣把火苗藏在心裡，不開心也不直接說，等到忍不下去了才突然瞬間熄燈，旁人常常一頭霧水。",
      "過度挑剔時機是否「百分百安全」，反而容易讓原本夠格上場的好作品一直鎖在草稿匣裡。",
    ],
    strategyLead:
      "丁火的破局關鍵在於「把專注聚焦成雷射」——同一時間只打透一個高價值目標，其餘雜訊全部靜音。",
    strategyLeads: [
      "你的光芒不需要照亮整座廣場，只要把一盞聚光燈打在對的關鍵問題上，價值就會立刻被放大。",
      "每次想太多時，先關掉腦內電影院、花十五分鐘做出一個可看的雛形，焦慮立刻減半。",
      "挑對能懂你深度的小眾圈子深耕，比起討好全世界，被對的人深深信任更適合你。",
      "替情緒與腦力設定固定關燈時間，保留足夠油芯，你的直覺才會長長久久保持清明。",
    ],
  },
  戊: {
    stem: "戊",
    element: "土",
    nickname: "厚山承載型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}自帶一種讓人安心的穩重氣場（【上升${asc}】配【${ming}】），核心本質是重信用、扛得住大事的【戊土・${arch}】——你不會輕易承諾，但只要點頭答應就會咬牙做到位，身邊的人遇到亂局總第一個想到你。`,
    everydayPortrait:
      "你做事講求紮實有根據，討厭華而不實的畫大餅；只是有時太求穩、習慣照既有節奏走，面對突然轉向的市場或人際變局，反應會慢半拍。",
    buildCareerSummary: (pat, mc) =>
      `你的職場含金量在於「能管大事、能守大盤」——把【${pat}】的結構力放進【天頂${mc}】的定位，最適合掌握核心營運、資產管理、大型專案統籌或建立長青品牌，時間越久你的不可替代性越高。`,
    buildCareerScenario: (topM, ind) =>
      `你常默默做了最重的底層工作卻不愛邀功。趁【${topM}】前把你替團隊守住的底線、穩定下來的「${ind}」業績或 SOP 系統具象化，主動爭取更高層級的管理權與長期分紅。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你天生有守大財、累積實體與核心資產的體質，最怕的卻是「太講義氣替親友背書」或把錢卡死在動不了的沉沒項目裡。保留至少 25% 高流動現金，【${lowM}】絕不接手別人的財務爛攤。`
        : `你的財富靠「時間複利＋信用變現」滾出來，完全不需要追逐高風險暴利。專注把主業現金流做厚，固定配置穩健收息與長線資產，每逢【${topM}】再適度加碼即可。`,
    buildLoveSummary: (sp, xi) =>
      `你的愛都藏在實際行動裡——接送、扛家計、解決問題，樣樣不落人後，只是偶爾太木訥。對【戊土】配夫妻宮【${sp}】來說，能懂得欣賞你的踏實、又帶【${xi}】氣場替生活添點靈活溫度的伴侶最合拍。`,
    buildLoveScenario: (moon) =>
      `意見不同時，你容易固守立場或直接沉默硬扛，讓氣氛整個僵住。試著先鬆開防線（也安撫月亮${moon}的緊繃）：「我知道你也是為了我們好，給我一點時間消化，我們把彼此最在意的兩點列出來調整。」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你的招牌就是「靠譜」兩個字，遷移宮【${tr}】配交友宮【${fr}】意味著你的好資源多半來自老朋友轉介紹與長期合作夥伴；多靠近思路敏捷、帶【${xi}】氣場的夥伴，能幫你打開新視野。`,
    buildSocialScenario: (xi) =>
      `你太容易當朋友圈裡的「免費救火員」。合作前先把權責與報價講清楚，優先把心力投資在能跟你互通資源、深耕【${xi}】領域的長期盟友身上。`,
    blindSpotLead:
      "戊土最容易卡關的地方在於「太能忍、太慢轉彎」，明明某件事或某段關係早已失去效益，卻因為重情重舊而遲遲不肯放手。",
    blindSpotLeads: [
      "你就像一輛載滿備胎的大卡車，路上超穩，但也因為行李太多、轉彎前得先倒三次車。",
      "戊土最大的軟肋不是沒能力，而是太重信用，連早就沒互惠的舊包袱都不忍心放下。",
      "面對需要表態的關鍵時刻，習慣先說「再觀察看看」，結果好機會往往被動作更快的人先接走。",
      "當你覺得肩膀越來越沉，八成不是體力變差，而是又默默把別人的責任塞進自己背袋裡。",
    ],
    strategyLead:
      "戊土要突破天花板，靠的是「穩中求變」——守住核心基本盤的同時，每季刻意給自己留一個小額試錯窗口，讓大船也能靈活轉舵。",
    strategyLeads: [
      "先確認核心本金與睡眠都在安全線以上，再大膽撥一成預算去試新跑道，穩健也能長出爆發力。",
      "每半年幫行事曆跟人脈做一次大掃除，把過時承諾卸下貨車，跑起來立刻輕盈一截。",
      "你天生自帶厚實信任感，把這份信用轉化成高單價長約或穩定資產，複利最容易站在你這邊。",
      "多跟節奏快、愛嘗鮮的夥伴組隊，一個看遠路一個顧油箱，彼此剛好互補。",
    ],
  },
  己: {
    stem: "己",
    element: "土",
    nickname: "沃土育成型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}給人親切好溝通的印象（【上升${asc}】配【${ming}】），內在則是心思細密、極具包容與實務手腕的【己土・${arch}】——你很懂得把零散的人與資源揉合成型，低調做事卻往往掌握著真正關鍵的細節。`,
    everydayPortrait:
      "你觀察力很細，常比別人早一步想到流程哪裡會卡關；但有時太想面面俱到、幫大家都顧好，反而把自己累得喘不過氣，還容易在心裡默默生悶氣。",
    buildCareerSummary: (pat, mc) =>
      `你在職場上最具不可替代性的本事，在於「把複雜系統理順、把別人做不細的環節打磨到極致」——結合【${pat}】與【天頂${mc}】，走幕僚核心、精細營運、顧問服務、教學育成或高回購品牌最能長久變現。`,
    buildCareerScenario: (topM, ind) =>
      `別再當默默善後的隱形功臣。把你在「${ind}」裡建立的高效流程、客戶留存率或成本節省整理成具體成果，趁【${topM}】主動對外發聲或提案，讓專業細膩度直接轉成更高報價。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你對生活帳目與現金流其實很有感，適合「穩健底倉＋熟悉領域的精細套利」。切忌因為貪小便宜或人情請託買進看不懂的標的；【${topM}】可適度擴大勝率最高的配置，【${lowM}】以守現為主。`
        : `你的財富屬於「細水長流、越養越肥」的沃土型。先把日常開支與儲蓄帳戶自動切分，避免零碎情緒消費吃掉結餘，把資金慢慢累積在可產生穩定現金流的資產上。`,
    buildLoveSummary: (sp, xi) =>
      `你愛一個人會用最貼心的日常照顧去表現，但也極度需要對方把你的付出看在眼裡——【己土】配夫妻宮【${sp}】說明你最怕「理所當然的冷漠」，找一個懂感恩、氣場開朗且帶【${xi}】行互補的對象最幸福。`,
    buildLoveScenario: (moon) =>
      `別把不滿全藏在「算了，我自己做比較快」裡，那只會讓月亮【${moon}】累積怨氣。試著溫和而明確地分工：「這件事我一個人扛有點吃力，這禮拜這部分交給你負責好嗎？」讓對方也有機會照顧你。`,
    buildSocialSummary: (tr, fr, xi) =>
      `你很會經營細水長流的人情網，遷移宮【${tr}】配交友宮【${fr}】代表你往往透過熟人推薦與專業口碑獲得好機會；多結識格局開闊、行動力強且帶【${xi}】行氣場的夥伴，能帶動你跳級。`,
    buildSocialScenario: (xi) =>
      `學會替自己的好心設一道「邊界門檻」：遇到只索取不回饋的關係果斷降頻，把寶貴的耐心留給同樣重視長期信用、深耕【${xi}】圈層的真朋友。`,
    blindSpotLead:
      "己土最常陷入的盲區是「事事親力親為、太怕得罪人」，結果被瑣事綁死，真正能拉開層級的大決定反而一拖再拖。",
    blindSpotLeads: [
      "你就像把整張辦公桌都讓給同事放資料的好心同事，結果自己連打開筆電的位置都快沒了。",
      "己土總覺得「我順手做一下最快」，久而久之大家都習慣把雜事往你身上放，你的核心主業反而沒時間澆水。",
      "因為太懂得體諒別人的難處，談條件或報價時常先替對方砍價，最後累到懷疑自己為什麼這麼忙。",
      "當你開始覺得哪裡都卡卡的、提不起勁，通常提醒你最近照顧了太多別人，卻忘了照顧自己這塊田。",
    ],
    strategyLead:
      "己土要升級格局，關鍵在於「先顧好自己的核心田地，再談照顧別人」——把 80% 精力收回到最有複利的主軸上。",
    strategyLeads: [
      "每天早上先做完對你未來最有幫助的那一件事，再打開訊息處理大家的臨時請求。",
      "學會溫柔地把球丟回去：「這個我幫你排到週四，或者你要不要先照這個步驟試試？」",
      "你最擅長把散亂的材料養出好收成，只要選對一塊有價值的土壤專心耕耘，回報會穩到讓你睡得香。",
      "把自己的標準與價目寫清楚，真正尊重你專業的人不會因為你有界線就離開。",
    ],
  },
  庚: {
    stem: "庚",
    element: "金",
    nickname: "鍛鋼決斷型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}自帶俐落分明的氣場，【上升${asc}】配【${ming}】坐命，骨子裡是說一不二、講求效率與公平的【庚金・${arch}】——你討厭拖泥帶水與裝模作樣，遇到問題習慣直切要害，越是高壓硬仗越能激出你的真本事。`,
    everydayPortrait:
      "你重義氣、守底線，對認定的朋友兩肋插刀；但因為標準高、講話太直白，有時明明是好意提醒，落進別人耳裡卻像一把沒收鞘的刀。",
    buildCareerSummary: (pat, mc) =>
      `你天生適合「解決高難度硬問題、靠專業威信拿定價權」——把【${pat}】的鋒芒對準【天頂${mc}】的舞台，無論是改革管理、談判商務、技術攻堅或專業執業，只要規則透明、論功行賞，你都能殺出重圍。`,
    buildCareerScenario: (topM, ind) =>
      `與其在講究表面和諧的環境裡憋屈，不如在【${topM}】直接瞄準「${ind}」裡最需要破局或重整的關鍵位置；提案時直接拿出數據、時程與預期效益，你的果斷本身就是最強議價籌碼。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你敢衝敢斷，遇到大行情能果斷出手，但最怕判斷失準時不肯認輸、硬扛到底。投資與做生意務必事先寫死「最大虧損紅線」，獲利達標先抽三成落袋，【${lowM}】收刀觀望就是最高紀律。`
        : `你適合「專業高單價變現＋冷靜紀律配置」，不靠賭運氣而靠制度贏錢。建立固定比例的現金防線與自動化投資，避免在壓力大時用衝動消費或高槓桿發洩情緒。`,
    buildLoveSummary: (sp, xi) =>
      `你在感情裡愛恨分明、極度重視忠誠與對等——【庚金】配夫妻宮【${sp}】代表你無法忍受敷衍與欺瞞，比起一味順從，你更欣賞頭腦清楚、有自己骨氣，同時能以【${xi}】氣場柔化你稜角的靈魂戰友。`,
    buildLoveScenario: (moon) =>
      `發生摩擦時，你容易瞬間開啟「法庭辯論模式」，贏了道理卻輸了感情。提醒自己先幫月亮【${moon}】降溫三秒，改說：「我不是要怪你，我是真的很在乎這件事，我們換個方式說好嗎？」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你的朋友重質不重量，遷移宮【${tr}】配交友宮【${fr}】顯示你最吸引欣賞你爽快與實力的同頻強者；遠離愛在背後搞小動作的圈子，多連結氣場溫潤、帶【${xi}】行互補的實幹派貴人。`,
    buildSocialScenario: (xi) =>
      `對事保持精準、對人多留三分台階。合作前先把合約與分工寫得清清楚楚，重點經營 4–5 位同樣守信用、在【${xi}】領域能互通戰力的核心盟友。`,
    blindSpotLead:
      "庚金破局力強悍，唯一要留神的是「鋒芒過露、話說太滿」，無意間替自己招來原本可以避開的人事阻力。",
    blindSpotLeads: [
      "你像一把開箱即鋒利的菜刀，切開問題快狠準，但也容易一不小心把原本站你這邊的隊友也劃到。",
      "庚金最吃虧的瞬間往往不是判斷錯，而是判斷太對、講得太直，讓人下不了台而反過來卡你進度。",
      "遇到效率慢的人火氣一上來，乾脆自己硬劈開路，短期痛快、長期卻讓自己變成像孤軍作戰。",
      "偶爾停下來確認一下對方真正要的是什麼，比急著糾正對方邏輯漏洞更省力。",
    ],
    strategyLead:
      "庚金要成大器，講究「剛刀入鞘、該出鞘時一擊必中」——平常收斂稜角蓄勢，等到旺月與關鍵局點再全力出手。",
    strategyLeads: [
      "把你的直爽留給核心方案與數字，對人的溝通多放一層緩衝墊，你推動變革的阻力會少一半。",
      "選一個真正需要「快刀斬亂麻」的高難度賽道，在別人還在猶豫的地方拿下第一波紅利。",
      "找一位懂得講人情與圓場的搭檔陪你談判，你負責亮底線、對方負責接情緒，組合無敵。",
      "重要戰役結束後記得收刀保養——休息、睡眠與複盤能讓你的判斷力一直維持在頂級狀態。",
    ],
  },
  辛: {
    stem: "辛",
    element: "金",
    nickname: "琢玉精準型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}舉手投足帶著【上升${asc}】與【${ming}】的精緻感，內在則是極度講究品味、細節與尊嚴的【辛金・${arch}】——你外表看來冷靜克制，內心卻有一套絕不妥協的高標準，對粗糙與將就幾乎零容忍。`,
    everydayPortrait:
      "你對品質、邏輯與審美有天然雷達，很會一眼挑出問題所在；但也因為自尊心強、太在意表現夠不夠完美，有時會在心裡給自己施加過重的無形壓力。",
    buildCareerSummary: (pat, mc) =>
      `你的職涯價值在於「高質感、高精準度的稀缺專業」——把【${pat}】的洞察力放進【天頂${mc}】的定位，極適合走精品品牌、專業顧問、財務法務、精密設計或高單價個人 IP，寧做小眾頂級也不打低價肉搏戰。`,
    buildCareerScenario: (topM, ind) =>
      `想拉高身價，與其多接低價雜案，不如趁【${topM}】把你在「${ind}」的代表作包裝成高辨識度的旗艦服務；面對客戶時先亮出專業標準與篩選條件，反而更讓人敬重你的報價。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你對好東西與優質資產很有眼光，容易靠精挑細選累積高含金量財富；唯一要留意別為維持體面或追求完美體驗過度超支。設定好「享樂預算上限」，【${topM}】精準佈局，【${lowM}】守住現金流。`
        : `你最適合「精品專業現金流＋低雜訊穩健資產」的優雅理財法。把固定比例收入先鎖進安全底倉，拒絕任何催促你立刻掏錢的高壓推銷，【${lowM}】以保本為最高原則。`,
    buildLoveSummary: (sp, xi) =>
      `你談感情很看重「氣質契合、尊重與分寸感」，寧缺勿濫——【辛金】配夫妻宮【${sp}】說明你心軟卻嘴硬，遇上懂得細細讀懂你、又帶【${xi}】氣場給你溫暖包容的伴侶，才會真正卸下心防。`,
    buildLoveScenario: (moon) =>
      `心裡受傷時，你習慣用「冷冷的禮貌」把對方推遠，反而讓彼此誤會更深。試著替月亮【${moon}】誠實說一句：「我剛剛其實有點難過，不是在生氣，只是需要你先安撫我一下。」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你自帶高辨識度的質感磁場，遷移宮【${tr}】配交友宮【${fr}】意味著你的貴人往往來自重視專業與品味的精緻圈層；多與氣度大方、帶【${xi}】氣場能替你開拓舞台的伯樂交流。`,
    buildSocialScenario: (xi) =>
      `不必為了合群去擠不適合你的場合。定期在【${xi}】領域的專業聚會或線上發表中展現你的獨到見解，真正懂你價值的高段位夥伴自然會靠過來。`,
    blindSpotLead:
      "辛金審美與標準極高，最容易卡住進度的關卡在於「對自己與他人都過度苛求完美」，一有微瑕就想推倒重來或陷入冷戰。",
    blindSpotLeads: [
      "你像拿著珠寶放大鏡看日常的人，作品品質自然超高，但也容易因為一粒小灰塵就悶掉一整天。",
      "辛金最容易卡在「再修一下就能更好」，結果修著修著把本來最對味的上市時間修錯過了。",
      "受委屈時你很少大吵大鬧，只會安靜扣分、突然冷掉，讓對方根本不知道是哪句話踩到雷。",
      "別拿自己的最完美標準去要求每一個合作夥伴，有些事做到八十分準時交件，就已經贏過九成人了。",
    ],
    strategyLead:
      "辛金的進階心法是「先完成再精修、用質感換槓桿」——把挑剔的眼光用在挑對賽道與夥伴，別拿來反覆折磨自己。",
    strategyLeads: [
      "先把初版準時端上桌拿到市場回饋，再用你最拿手的打磨功夫把它拋光成代表作。",
      "你的品位與敏銳度很適合做高單價、小而美的路線，不用跟別人拚誰便宜、拚誰量多。",
      "遇上在意的人或夥伴，把「心裡覺得不舒服的地方」提早輕輕說出來，比悶著冷戰舒服十倍。",
      "替自己保留一個不用算績效的小愛好，心一旦鬆了，靈感反而亮得更乾淨。",
    ],
  },
  壬: {
    stem: "壬",
    element: "水",
    nickname: "江海縱橫型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}身上帶著【上升${asc}】與【${ming}】的流動感，骨子裡是視野開闊、腦筋轉得飛快的【壬水・${arch}】——你天生討厭被死板規矩框住，越大的平台、越有變化的局勢越能激發你的靈感與野心。`,
    everydayPortrait:
      "你學東西快、適應力強，聊起趨勢與點子總能舉一反三；只是興趣廣、腦子動太快，如果沒有清楚的河道與里程碑，很容易同時開太多坑卻沒把最值錢的那條挖深。",
    buildCareerSummary: (pat, mc) =>
      `你的職場優勢是「跨界整合、抓大趨勢與快節奏破局」——把【${pat}】的機動性結合【天頂${mc}】的舞台，最適合做商業開發、跨區市場、數位產品、策略顧問或內容流量變現，格局越大越如魚得水。`,
    buildCareerScenario: (topM, ind) =>
      `別把自己困在一成不變的例行庶務裡。趁【${topM}】前鎖定「${ind}」裡最有成長曲線的 1–2 條主線，先砍掉分散注意力的副線，集中火力把其中一條做成能複製擴張的成果，談條件時直接談股權、抽成或專案主導權。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你的財富格局偏「大水大流」，抓對風口時進帳極快，但沒築好堤防也容易花得快或被高波動行情反噬。務必把「流動交易資金」與「長期不可動底倉」物理隔離，【${topM}】順勢放大，【${lowM}】嚴格控倉。`
        : `你很會找新機會，但最怕資金被太多小投資攤薄。集中資源做「高現金流專業＋少數高流動核心資產」，設好每季結算機制，【${lowM}】先保流動性再談擴張。`,
    buildLoveSummary: (sp, xi) =>
      `在感情裡你需要「思想能同頻、生活有新鮮感，同時彼此保有呼吸空間」——【壬水】配夫妻宮【${sp}】代表控制欲太強或一成不變的關係會讓你窒息，能陪你一起看世界、又帶【${xi}】氣場穩住港灣的伴侶最懂你。`,
    buildLoveScenario: (moon) =>
      `吵架時你容易下意識「轉移話題或先逃離現場」，讓對方覺得你在敷衍。下次感覺快要抽離（月亮${moon}想躲開）時，先給對方一個明確時間點：「我現在腦袋太亂，先出去走 20 分鐘，回來我一定跟你把這件事談完。」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你天生是跨圈連結者，遷移宮【${tr}】配交友宮【${fr}】顯示你越往外跑、越接觸不同產業，貴人運就越旺；關鍵是身邊要有能幫你落地的【${xi}】行執行派搭檔，把你的好點子變成真金白銀。`,
    buildSocialScenario: (xi) =>
      `認識很多人對你來說不難，難的是「把泛泛之交沉澱成深度同盟」。每季挑出 5 位最互補的【${xi}】領域夥伴做具體合作，比一直換新圈子更有複利。`,
    blindSpotLead:
      "壬水最大的破口是「戰線開太廣、定性被新奇點子分散」，導致每個方向都只做到七十分，錯失原本能拿九十五分的主場。",
    blindSpotLeads: [
      "你像一條活力超強的大河，什麼好玩都想流過去看一眼，結果還沒聚成水庫，水量就先散光了。",
      "壬水最怕的不是沒機會，而是太聰明、太容易膩，常在快要收割的前一公里突然想換賽道。",
      "因為習慣邊走邊想辦法，前置條款若沒寫清楚，後面遇上合作分歧反而要花更多時間收拾。",
      "當你同時追著五個新題目跑時，看起來超忙，其實真正長成資產的成果卻沒幾個。",
    ],
    strategyLead:
      "壬水要化江海為大財，核心只有四個字「築堤收束」——先用紀律畫出主河道，讓你的聰明才智全數往同一個出口衝刺。",
    strategyLeads: [
      "替每個新靈感先排進「下一季點子停車場」，眼前這九十天只把主力那條河道挖深挖寬。",
      "你很適合做高流動、高槓桿的跨界生意，但一定要同步搭配一個自動存錢的「蓄水池」底倉。",
      "找一位穩重愛盯進度的夥伴當堤岸，你負責看見趨勢與開路，他負責幫你把戰果留住。",
      "把自由建立在充裕的現金墊與清楚合約上，有底氣的彈性才玩得長久又盡興。",
    ],
  },
  癸: {
    stem: "癸",
    element: "水",
    nickname: "雨露靈感型",
    buildPersonalitySummary: (u, asc, ming, arch) =>
      `${u}有著【上升${asc}】與【${ming}】交織出的獨特氣質，內裡是直覺極準、思維深沉又充滿想像力的【癸水・${arch}】——你表面安靜柔和，其實什麼都看在眼裡，常常能繞過正面硬撞，用最輕巧的方式滲透核心。`,
    everydayPortrait:
      "你共情力強、很有創意與靈感，總能察覺別人忽略的細微氣氛；但也因為吸收太多環境情緒，若沒有固定的獨處排毒時間，很容易莫名疲憊或猶豫不決。",
    buildCareerSummary: (pat, mc) =>
      `你的職涯天賦在於「深度洞察、創意轉譯與精準切中人心」——把【${pat}】的靈巧結合【天頂${mc}】的專業位置，極適合做研究分析、心理／顧問服務、創意企劃、精準行銷或小眾高黏著度的專業品牌。`,
    buildCareerScenario: (topM, ind) =>
      `你的好點子常敗在「想得很完美卻遲遲沒端出來」。趁【${topM}】前在「${ind}」推出一個最小可行版本（MVP）先讓市場回饋，用真實成果取代腦內猜測，你的專業溢價會跳升得非常快。`,
    buildWealthScenario: (strong, topM, lowM) =>
      strong
        ? `你對暗流與潛在機會有天生的直覺，往往能比大眾早一步看到趨勢；要防的是情緒波動時改變主意或輕信包裝華麗的故事。用白紙黑字的進出場規則約束直覺，【${topM}】穩步加碼，【${lowM}】落袋為安。`
        : `你適合「低壓力、自動化、細水長流」的財富累積法。把每月儲蓄與定投交給系統自動執行，避免把寶貴的腦力耗在每天盯盤焦慮上，把靈感留給能持續變現的專業作品。`,
    buildLoveSummary: (sp, xi) =>
      `你渴望的是「不用解釋太多就能懂彼此」的深層連結，表面隨和、心門其實設得很深——【癸水】配夫妻宮【${sp}】提醒你，找一個情緒明朗、說話坦白且帶【${xi}】氣場的伴侶，能把你從過度猜測裡溫柔拉出來。`,
    buildLoveScenario: (moon) =>
      `當你開始在腦中腦補「他是不是不在乎我了」，先別急著築起心牆。直接向對方核對事實（安撫月亮${moon}的敏感）：「我最近比較敏感，剛才有點擔心你是不是生氣了，可以聽你親口說一下嗎？」`,
    buildSocialSummary: (tr, fr, xi) =>
      `你很懂得在安靜中觀察人心，遷移宮【${tr}】配交友宮【${fr}】顯示你不需要靠人海戰術，只要遇上真誠不敷衍、能給你實際推進力的【${xi}】行貴人，就能建立極高信任度的長期合作。`,
    buildSocialScenario: (xi) =>
      `保護好自己的情緒能量場：遠離愛抱怨、界線模糊的人，把有限的社交電力優先留給思維清晰、做事踏實的【${xi}】領域夥伴。`,
    blindSpotLead:
      "癸水最容易吃虧的地方在於「過度吸收外界情緒、在腦中反覆糾結」，把寶貴的執行窗口耗在猶豫與自我懷疑裡。",
    blindSpotLeads: [
      "你就像一塊吸水性超強的海綿，走進情緒緊繃的空間，別人還沒覺得怎樣你已經先累到想回家躺平。",
      "癸水太習慣先猜對方在想什麼，結果往往還沒把事實問清楚，自己就先被腦補劇本嚇退一步。",
      "細膩敏感是你的天賦，但如果每天晚上都在回放白天說錯的兩句話，電力很快就被漏光了。",
      "等感覺「全部準備好」才肯動手，容易錯過那段原本最適合小規模試水的輕盈窗口。",
    ],
    strategyLead:
      "癸水要讓天賦落地變現，秘訣是「小步快跑、用行動驗證直覺」——別等百分之百確定才出發，先跨出第一步就能看見清晰的局。",
    strategyLeads: [
      "每次覺得心裡毛毛的或猜不透，直接發一則簡短確認訊息把事實攤在陽光下，焦慮立刻消散。",
      "把你的靈感切成「今天能做完的 30 分鐘迷你任務」，用真實小回饋把猶豫慢慢融化掉。",
      "每天留一段關靜音、不接別人情緒的獨處時光，你的雷達清乾淨了，直覺準得像外掛一樣。",
      "挑選界線清楚、說話坦白的夥伴同行，你不必費神讀心，就能專心把最拿手的洞察變成作品。",
    ],
  },
};

export interface ElementWellnessVernacular {
  element: ElementName;
  buildSummary: (watchOrgan: string, weakEl: ElementName, weakOrgan: string) => string;
  practicalRoutine: string;
}

export const ELEMENT_WELLNESS_VERNACULAR_DB: Record<ElementName, ElementWellnessVernacular> = {
  木: {
    element: "木",
    buildSummary: (watchOrg, weakEl, weakOrg) =>
      `你的身體就像拉太緊的弓弦，平常撐得住，一忙起來就容易卡在【木行（${watchOrg}）】的緊繃與氣鬱，同時別忘了溫養偏弱的【${weakEl}行（${weakOrg}）】。`,
    practicalRoutine:
      "每天下午安排 5 分鐘伸展肩頸與側腰（疏通肝膽經），晚餐盡量在睡前三小時完成；只要連續兩天覺得眼壓高或莫名煩躁，當晚直接取消非必要行程提早關燈睡覺。",
  },
  火: {
    element: "火",
    buildSummary: (watchOrg, weakEl, weakOrg) =>
      `你的大腦轉速快、神經容易處在微亢奮狀態，體質首要降溫防護的是【火行（${watchOrg}）】，並同步補足偏弱的【${weakEl}行（${weakOrg}）】底氣。`,
    practicalRoutine:
      "下午兩點後把濃茶與咖啡換成溫開水或麥茶，睡前 40 分鐘把手機放到臥室門外充電，改做 5 分鐘慢呼氣或溫水泡腳——只要睡眠穩住，你的判斷力就會立刻回來。",
  },
  土: {
    element: "土",
    buildSummary: (watchOrg, weakEl, weakOrg) =>
      `你一進入高壓模式，消化與代謝系統往往比情緒更早亮起紅燈——優先照顧好【土行（${watchOrg}）】，同時替偏弱的【${weakEl}行（${weakOrg}）】留出修復空檔。`,
    practicalRoutine:
      "三餐盡量定時定量、七分飽就好，別邊滑手機邊狼吞虎嚥；飯後散步 10 分鐘比久坐喝冰飲更能拉高下午的專注續航力。",
  },
  金: {
    element: "金",
    buildSummary: (watchOrg, weakEl, weakOrg) =>
      `你對環境乾燥、換季與長期緊繃特別敏感，體質保養重點放在【金行（${watchOrg}）】的潤澤與呼吸節律，並溫補偏弱的【${weakEl}行（${weakOrg}）】。`,
    practicalRoutine:
      "保持室內適度濕度、少吃過燥油炸，每週安排至少兩次 30 分鐘有氧快走或慢跑讓心肺徹底換氣；感到胸悶壓力大時，做三組「吸四秒、吐六秒」長呼氣特別見效。",
  },
  水: {
    element: "水",
    buildSummary: (watchOrg, weakEl, weakOrg) =>
      `你的精力像蓄電池，平常很耐操，但一旦長期熬夜透支就會直接掉電——優先守住【水行（${watchOrg}）】的修復底盤，並補足偏弱的【${weakEl}行（${weakOrg}）】。`,
    practicalRoutine:
      "守住「晚上 11 點半前上床」這條黃金底線，平常多注意腰腹與雙腳保暖、少喝冰飲；只要連續兩晚睡不滿 6 小時，隔天嚴禁做重大財務或合約拍板。",
  },
};

/**
 * Distinct annual takeaway phrasing driven by actual yearly posture & pressure
 */
export function buildAnnualTakeawayVernacular(params: {
  targetYear: number;
  isXiYear: boolean;
  isJiYear: boolean;
  highPressure: boolean;
  topMonthName: string;
  cautionMonthName: string;
}): string {
  const { targetYear, isXiYear, isJiYear, highPressure, topMonthName, cautionMonthName } = params;
  if (isXiYear && !highPressure) {
    return `白話一句：${targetYear} 是難得的順風放大年，把最關鍵的出手排在【${topMonthName}】，贏面大時別客氣，拿到成果記得先鎖三成落袋。`;
  }
  if (isXiYear && highPressure) {
    return `白話一句：${targetYear} 屬於「有機會但考驗重」的升級關卡——【${topMonthName}】全力搶佔高地，【${cautionMonthName}】先顧好體力與合約底線，熬過壓力就是大躍進。`;
  }
  if (isJiYear && highPressure) {
    return `白話一句：${targetYear} 勝率最高的打法在於「先避開致命大錯」——【${cautionMonthName}】嚴守現金與睡眠，把火力留到【${topMonthName}】精準反擊。`;
  }
  if (isJiYear) {
    return `白話一句：${targetYear} 適合內功打底與汰弱留強，別急著四處開新戰線，把資源集中在【${topMonthName}】做小步驗證最穩當。`;
  }
  return `白話一句：${targetYear} 屬於節奏決勝的平穩盤——【${topMonthName}】主動推進代表作，【${cautionMonthName}】放慢步調檢查細節，全年淨值自然穩步墊高。`;
}

/**
 * Distinct defense floor phrasing based on BaZi strength + posture
 */
export function buildDefenseFloorVernacular(params: {
  strengthScore: number;
  authorityShort: string;
  auspiciousDir: string;
  isJiYear: boolean;
}): string {
  const { strengthScore, authorityShort, auspiciousDir, isJiYear } = params;
  if (isJiYear) {
    return `今年先守「保本不踩雷」：保留 6–9 個月現金安全墊，絕不替人作保或高槓桿追價；簽約前必過人類圖【${authorityShort}】檢核，重要會談優先朝向奇門利方【${auspiciousDir}】。`;
  }
  if (strengthScore >= 52) {
    return `身強不怕機會少，只怕順風押太滿：單一高波動標的控制在可支配資產 20% 以內，每賺一筆先抽三成進底倉；重大簽約前核對【${authorityShort}】並借勢【${auspiciousDir}】。`;
  }
  return `穩健借力勝過單打硬扛：保留至少 6 個月緊急預備金，大額支出或合夥出資執行 72 小時冷靜期，並以【${authorityShort}】與利方【${auspiciousDir}】作為最終把關。`;
}

/**
 * Plain-language Cross-Verification Executive Summary (replaces robotic boilerplate)
 */
export function pickVernacularVariant<T>(seed: string, variants: readonly T[]): T {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return variants[Math.abs(h) % variants.length];
}

export const ZIWEI_MING_VERNACULAR_DB: Record<string, { style: string; workEdge: string; watchout: string }> = {
  紫微: { style: "天生自帶主場與定盤氣場，習慣站在全局制高點做決策", workEdge: "適合統籌資源、帶核心專案或打造個人權威品牌", watchout: "忌因顧面子而獨自扛下所有難題" },
  天機: { style: "腦袋轉速極快、舉一反三，總能比別人早一步看見局勢解法", workEdge: "擅長策略規劃、顧問分析、系統設計與跨界企劃", watchout: "忌想太多反而延誤最佳出手時機" },
  太陽: { style: "光熱外放、樂於扛責照顧身邊人，越在公開舞台越有發揮", workEdge: "靠口碑、公開演說、業務開拓與團隊凝聚力賺溢價", watchout: "忌過度燃燒自己去照亮不懂感恩的關係" },
  武曲: { style: "務實果決、重視結果與現金流，講究把事做到位而非空談", workEdge: "極具商業執行力、財務紀律與硬核專案交付能力", watchout: "忌語氣太直硬，忽略人情潤滑的複利價值" },
  天同: { style: "溫和好相處、重視生活質感與心理舒適度，具天然親和力", workEdge: "擅長體驗設計、內容創作、協調溝通與長期客戶維護", watchout: "忌太安逸而把關鍵決策一拖再拖" },
  廉貞: { style: "敏銳俐落、懂規則也懂人性，既有品味又有極強勝負欲", workEdge: "在公關談判、創意商業化與高複雜度專案中極具殺傷力", watchout: "忌情緒上頭時跟人硬碰硬留下後患" },
  天府: { style: "穩重藏鋒、擅長守成與資源配置，越到關鍵時刻越沉得住氣", workEdge: "適合掌握核心資源、穩健擴張與建立可持續現金流", watchout: "忌過度保守而錯過需要果斷卡位的新趨勢" },
  太陰: { style: "細膩內斂、審美與洞察力俱佳，習慣在幕後把細節打磨到完美", workEdge: "適合長線資產規劃、品牌美學、研究與高信任度專業服務", watchout: "忌把委屈悶在心裡反覆內耗" },
  貪狼: { style: "多才多藝、好奇心旺盛且極懂人情世故，天生自帶社交磁場", workEdge: "跨界整合、商業開發、行銷爆品與人脈變現能力一流", watchout: "忌同時開太多戰場導致主力分散" },
  巨門: { style: "觀察入微、邏輯犀利，一眼就能抓出方案或話語裡的漏洞", workEdge: "適合法律合約、研究分析、教學演講與專業顧問定位", watchout: "忌說話太一針見血，把本來能談成的合作說僵" },
  天相: { style: "注重公平體面與秩序感，是團隊裡最可靠的副手與協調樞紐", workEdge: "擅長流程治理、客戶關係維護與高標準品質把關", watchout: "忌過度替別人著想反而委屈了自己的底線" },
  天梁: { style: "自帶長輩緣與護短俠氣，遇事冷靜沉著，天生像個解決難題的定海神針", workEdge: "適合風險控管、顧問督導、醫療教育或長期信任產業", watchout: "忌忍不住碎念說教，讓親近的人覺得有壓力" },
  七殺: { style: "魄力十足、敢闖敢拚，越是沒人走過的新局越能激出你的戰力", workEdge: "適合開疆闢土、獨立創業、轉型攻堅與高挑戰賽道", watchout: "忌只顧往前衝而忘了留退路與現金安全墊" },
  破軍: { style: "天生革新者，不甘於墨守成規，每一次大破大立都能換來格局躍升", workEdge: "擅長產品重構、市場破局與從舊結構裡開出新商機", watchout: "忌還沒想好新系統就先把舊底盤全部拆光" },
};

export const ZODIAC_ENERGY_VERNACULAR_DB: Record<string, string> = {
  牡羊座: "行動直覺快、喜歡直接破冰開局，拖泥帶水最消耗你",
  金牛座: "重視實質回報與手感安全感，穩紮穩打一旦累積就極難被撼動",
  雙子座: "資訊敏銳、擅長跨界串聯，多線思考是你的優勢但需要定期收斂",
  巨蟹座: "直覺護短、重視歸屬感與核心圈層，環境對了戰鬥力立刻翻倍",
  獅子座: "自帶主舞台氣場與大方格局，獲得認可與自主權時最能創造奇蹟",
  處女座: "細節控與流程優化高手，能把混亂系統整理成高效率精品",
  天秤座: "擅長平衡多方利益與美感編輯，選對合作搭檔勝過單打獨鬥",
  天蠍座: "洞察力極深、耐得住長線佈局，一旦鎖定目標就有驚人穿透力",
  射手座: "眼界開闊、重視成長空間與意義感，越接觸大格局越容易發光",
  摩羯座: "耐力與結構感極強，擅長把長期目標拆成一步步可驗證的里程碑",
  水瓶座: "思維前衛、不隨波逐流，最擅長用非典型解法打破僵局",
  雙魚座: "共情力與靈感直覺極高，把感受轉化為創意或陪伴服務最具魅力",
};

export function buildCrossVerificationSummaryVernacular(params: {
  eastAvgScore: number;
  westAvgScore: number;
  eastWestSyncScore: number;
  overallActionPosture: string;
  overallResonanceScore: number;
  strongestDimLabel: string;
  weakestDimLabel: string;
  seedKey?: string;
}): string {
  const {
    eastAvgScore,
    westAvgScore,
    eastWestSyncScore,
    overallActionPosture,
    overallResonanceScore,
    strongestDimLabel,
    weakestDimLabel,
    seedKey = `${eastAvgScore}-${westAvgScore}-${overallResonanceScore}`,
  } = params;

  const syncTone =
    eastWestSyncScore >= 85
      ? pickVernacularVariant(seedKey + ":hi", [
          `東西方十套系統難得高度同頻（六維同頻率 ${eastWestSyncScore}%，東方 ${eastAvgScore} / 西方 ${westAvgScore}），代表你今年的運勢訊號非常清晰、幾乎沒有自相矛盾的雜訊。`,
          `你的命盤在東西十脈間展現出罕見的一致性（同頻率 ${eastWestSyncScore}%，東 ${eastAvgScore} vs 西 ${westAvgScore}），外在現實機會與內在心理節奏對得非常準。`,
          `十脈交叉比對呈現高純度共振（同頻 ${eastWestSyncScore}%，東方 ${eastAvgScore} / 西方 ${westAvgScore}），這意味著你今年不必過度猜疑方向，專注把主線放大即可。`,
        ])
      : eastWestSyncScore >= 72
      ? pickVernacularVariant(seedKey + ":mid", [
          `東方五脈（均分 ${eastAvgScore}）與西方五脈（均分 ${westAvgScore}）大方向一致（同頻率 ${eastWestSyncScore}%），僅在局部執行節奏略有溫差，正好用來互相補盲。`,
          `從十脈全景來看，東方現實格局（${eastAvgScore} 分）與西方星象心理（${westAvgScore} 分）保持穩健呼應（同頻 ${eastWestSyncScore}%），屬於有攻有守、進退可控的一年。`,
          `東西十脈整體走勢相近（同頻 ${eastWestSyncScore}%，東 ${eastAvgScore} / 西 ${westAvgScore}），大局沒有劇烈衝突，只要在細節處照著各維度建議微調就能跑贏多數人。`,
        ])
      : pickVernacularVariant(seedKey + ":low", [
          `東方五脈（均分 ${eastAvgScore}）與西方五脈（均分 ${westAvgScore}）出現明顯張力（同頻率 ${eastWestSyncScore}%），代表今年外在環境與內心步調容易拉扯，更需要分清主次、別盲目硬衝。`,
          `十脈信號顯示東西陣營節奏不一（同頻 ${eastWestSyncScore}%，東 ${eastAvgScore} vs 西 ${westAvgScore}），這種盤面最忌諱「聽風就是雨」，必須先守住防線再挑高勝率單點出手。`,
          `今年屬於外在機遇與內在感受需要重新對焦的轉折期（同頻 ${eastWestSyncScore}%，東方 ${eastAvgScore} / 西方 ${westAvgScore}），把節奏放慢半拍反而能看清真正值錢的牌。`,
        ]);

  return `${syncTone} 整體合參分數 ${overallResonanceScore}/100，建議把今年定調為「${overallActionPosture}」：順風紅利最強落在【${strongestDimLabel}】，最需要先補防線的則是【${weakestDimLabel}】。`;
}

export function buildUserLifeSynthesis(params: {
  userName: string;
  targetYear: number;
  dayMasterStem: string;
  isStrong: boolean;
  primaryXi: ElementName;
  watchElement: ElementName;
  ziweiMingStar: string;
  sunSign: string;
  ascSign: string;
  hdType: string;
  hdAuthority: string;
  hdVariablesCode?: string;
  hdEnvName?: string;
  lifePathNumber?: number;
  currentPinnacle?: { stage: number; number: number; ageRange: string; theme: string };
  profectionHouse?: number;
  profectionLord?: string;
  profectionAdvice?: string;
  vedicMahadasha?: string;
  vedicAntardasha?: string;
  sadeSatiLabel?: string;
  mercuryPhaseLabel?: string;
  auspiciousDirection: string;
  strongestDim: string;
  weakestDim: string;
  actionPosture: string;
}): {
  coreEdge: string;
  wealthAndCareerPlaybook: string;
  loveAndSocialGuide: string;
  annualRhythmAndWellness: string;
  quickCheckpoints: string[];
} {
  const dm = getDayMasterVernacular(params.dayMasterStem);
  const zwKey = Object.keys(ZIWEI_MING_VERNACULAR_DB).find((k) => params.ziweiMingStar.includes(k));
  const zw = zwKey ? ZIWEI_MING_VERNACULAR_DB[zwKey] : {
    style: "彈性極高、善於吸收環境資源並依局勢調整身段",
    workEdge: "適合跨界整合與借勢平台放大個人影響力",
    watchout: "忌因環境雜訊過多而動搖自己的核心標準",
  };
  const sunDesc = ZODIAC_ENERGY_VERNACULAR_DB[params.sunSign] || "兼具理性規劃與直覺判斷";
  const wellness = getElementWellnessVernacular(params.watchElement);
  const seed = `${params.userName}:${params.dayMasterStem}:${params.ziweiMingStar}:${params.sunSign}:${params.targetYear}`;

  const envBoost = params.hdEnvName ? `，身處【${params.hdEnvName}】類型的場域時狀態最容易被放大` : "";
  const coreEdge = pickVernacularVariant(seed + ":edge", [
    `${params.userName}的十脈底色由「${params.dayMasterStem}${dm.element}（${dm.nickname}）」搭紫微「${params.ziweiMingStar}」與太陽「${params.sunSign}」共同定調：你${zw.style}，平時處事${sunDesc}。搭配人類圖「${params.hdType}」與生命靈數 ${params.lifePathNumber ?? "核心"} 號，你最值錢的競爭力在於「${zw.workEdge}」${envBoost}。`,
    `綜合東西十脈來看，${params.userName}天生結合了「${params.dayMasterStem}${dm.element}」的骨幹與紫微「${params.ziweiMingStar}」的格局——${dm.everydayPortrait} 加上太陽「${params.sunSign}」與上升「${params.ascSign}」的雙重推動，${zw.workEdge}；但日常務必記得：${zw.watchout}。`,
    `若只記一件事：${params.userName}最穩的長板是「${zw.workEdge}」。這股力氣來自「${params.dayMasterStem}${dm.element}」日主、紫微「${params.ziweiMingStar}」與太陽「${params.sunSign}」的合看${envBoost}。`,
    `${params.userName}做事的底色比較接近「${dm.nickname}」。紫微「${params.ziweiMingStar}」讓你${zw.style}，太陽「${params.sunSign}」則讓你平時處事${sunDesc}。人類圖「${params.hdType}」補上一句：把力氣放在「${zw.workEdge}」最省力。`,
    `把東西十脈收成生活語言，${params.userName}的競爭力落在「${zw.workEdge}」。日主「${params.dayMasterStem}${dm.element}」給骨幹，命宮「${params.ziweiMingStar}」給場面，上升「${params.ascSign}」給別人第一眼的印象。`,
    `先講你能依靠的那一面：${dm.everydayPortrait} 再加上紫微「${params.ziweiMingStar}」與人類圖「${params.hdType}」，${params.userName}最適合把「${zw.workEdge}」做成可被看見的成果。`,
  ]);

  const pinnacleNote = params.currentPinnacle
    ? `目前你正走生命靈數第 ${params.currentPinnacle.stage} 高峰（${params.currentPinnacle.ageRange}・高峰數 ${params.currentPinnacle.number}），核心主題為「${params.currentPinnacle.theme}」。`
    : "";
  const wealthTail = pickVernacularVariant(seed + ":wealth-tail", params.isStrong
    ? [
        `${params.userName}的八字底盤偏身強，今年賺錢與升遷靠「主動出擊＋拿主導權」，適合把核心時間押在【${params.primaryXi}】行相關領域或高溢價代表作，並用 30% 利潤鎖定安全底倉。`,
        `身強盤的${params.userName}今年適合把主導權拿在手上，核心時間押在【${params.primaryXi}】行，並用三成利潤鎖定安全底倉。`,
        `${params.targetYear} 年對身強的${params.userName}來說，升遷與進帳比較吃主動出擊，喜用仍先看【${params.primaryXi}】。`,
        `先承認${params.userName}扛得住主導位。今年把代表作放進【${params.primaryXi}】行，利潤先留三成作底倉。`,
      ]
    : [
        `${params.userName}的八字底盤偏細膩借力型，今年別硬拚純工時，最聰明的打法是「綁定強平台／強合夥人＋靠專業口碑溢價」，善用【${params.primaryXi}】行資源放大槓桿，大筆支出與合作務必先確認現金流。`,
        `借力型的${params.userName}今年不必硬拚工時。綁定能托住節奏的平台，並用【${params.primaryXi}】行資源放大專業溢價。`,
        `${params.targetYear} 年對${params.userName}較省力的打法是靠口碑與合作槓桿，大筆支出先確認現金流。`,
        `${params.userName}今年把力氣放在可被看見的專業交付，喜用先對準【${params.primaryXi}】，合作前先核對現金流。`,
      ]);
  const wealthAndCareerPlaybook = pickVernacularVariant(seed + ":wealth", [
    `${params.targetYear} 年整體定調為「${params.actionPosture}」，十脈最強順風口落在【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `今年事業與財務先抓主軸：順風口在【${params.strongestDim}】，全年定調是「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `把 ${params.targetYear} 年的工作與錢財收成一句：先走「${params.actionPosture}」，再把力氣押在【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `談到升遷與進帳，今年最值得經營的窗口在【${params.strongestDim}】。整體步調偏向「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `${params.userName}今年不必十面開花。先承認定調是「${params.actionPosture}」，再把代表作放進【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `工作與錢財這條線，今年先對準【${params.strongestDim}】。全年步調寫著「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `若只經營一個窗口，今年選【${params.strongestDim}】。其餘時間用來維持「${params.actionPosture}」的節奏。${pinnacleNote}${wealthTail}`,
    `${params.userName}可以把年度目標收斂成兩件事：走「${params.actionPosture}」，並把成果放進【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `財務與職涯不必分開焦慮。今年定調「${params.actionPosture}」，舞台在【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `先承認今年不求全面衝刺。定調是「${params.actionPosture}」，值得加碼的是【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `把升遷、接案與現金流放在同一張清單：主攻【${params.strongestDim}】，節奏跟著「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `今年事業書的第一頁寫著「${params.actionPosture}」。翻到執行頁，標題是【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `${params.targetYear} 年的代表作適合長在【${params.strongestDim}】。過程中記得維持「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `錢從哪裡來、位置怎麼站，今年都可以回到【${params.strongestDim}】與「${params.actionPosture}」這兩個座標。${pinnacleNote}${wealthTail}`,
    `先把力氣從分散的邀約收回來。今年主場在【${params.strongestDim}】，走法是「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `職涯與進帳的共同答案很短：${params.userName}今年走「${params.actionPosture}」，並深耕【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `從實績變現來看，【${params.strongestDim}】是今年回報率最高的入口，整體策略採「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `想讓收入與專業位置同步升級，先守住「${params.actionPosture}」，再集中資源打通【${params.strongestDim}】。${pinnacleNote}${wealthTail}`,
    `對準【${params.strongestDim}】做深度累積，配合「${params.actionPosture}」的節奏，會比盲目試探更省心。${pinnacleNote}${wealthTail}`,
    `本年度最誠實的槓桿點落在【${params.strongestDim}】，步調以「${params.actionPosture}」為核心準繩。${pinnacleNote}${wealthTail}`,
    `少開雜線、多留火力給【${params.strongestDim}】，並用「${params.actionPosture}」來篩選所有新合作。${pinnacleNote}${wealthTail}`,
    `如果只能留一個職涯主戰場，答案寫在【${params.strongestDim}】，推進節奏依循「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `事業成長講究順勢而為：今年順風位在【${params.strongestDim}】，操盤策略定為「${params.actionPosture}」。${pinnacleNote}${wealthTail}`,
    `把時間預算切七成給【${params.strongestDim}】，全程照「${params.actionPosture}」走，年底成果最容易被看見。${pinnacleNote}${wealthTail}`,
  ]);

  const loveAndSocialGuide = pickVernacularVariant(seed + ":love", [
    `在感情與核心人脈上，${params.dayMasterStem}${dm.element}配人類圖「${params.hdAuthority}」提醒你：所有重要關係與合夥決策，都別在情緒高點或為了顧面子當場答應。今年十脈最需要補防線的維度在【${params.weakestDim}】，與其花力氣討好消耗型社交，不如把時間集中留給能與你同頻成長、做事有交代、且帶【${params.primaryXi}】氣場的少數真貴人。`,
    `關係這條線，先守「${params.hdAuthority}」。${params.dayMasterStem}${dm.element}日主今年最容易在【${params.weakestDim}】失守，重要答應宜隔夜再回。把時間留給做事有交代、帶【${params.primaryXi}】氣場的少數人。`,
    `今年人際與感情的功課落在【${params.weakestDim}】。與其擴大無效社交，不如把${params.dayMasterStem}${dm.element}的真心留給能一起成長的人；拍板前先過人類圖「${params.hdAuthority}」。`,
    `若問誰值得深交：找帶【${params.primaryXi}】氣場、說話算話的人。${params.userName}在情緒高點最容易為了面子答應，這點要用「${params.hdAuthority}」擋下來。`,
    `感情與合夥都適用同一條紀律：不當場答應。今年【${params.weakestDim}】偏弱，${params.dayMasterStem}${dm.element}配「${params.hdAuthority}」就是你的煞車。`,
    `先把關係裡的界線講清楚。${params.dayMasterStem}${dm.element}今年在【${params.weakestDim}】較容易心軟，拍板前仍要回到「${params.hdAuthority}」。`,
    `人際的品質比人數重要。把時間留給帶【${params.primaryXi}】氣場的人，並用「${params.hdAuthority}」過濾臨時起意的答應。`,
    `${params.userName}今年不必經營所有局。感情與合作都先看【${params.weakestDim}】這道防線，再決定要不要往前一步。`,
    `親密與合夥共用同一個提醒：情緒上來時先不要回覆關鍵訊息。${params.dayMasterStem}${dm.element}配「${params.hdAuthority}」會比較穩。`,
    `今年最容易耗損的是【${params.weakestDim}】。少赴消耗型飯局，把晚上留給能一起把事情做完的人。`,
    `若有人要你立刻表態，先問自己是否過了「${params.hdAuthority}」。${params.dayMasterStem}${dm.element}的真心值得留給對的節奏。`,
    `關係經營可以很具體：每週只深談一位帶【${params.primaryXi}】氣場的人，其餘維持禮貌即可。`,
    `把「誰值得深交」寫成條件：做事有交代、願意對齊期待、並且不逼你在【${params.weakestDim}】失守。`,
    `${params.userName}在感情裡最需要的是可預期的回覆節奏。今年用「${params.hdAuthority}」保護【${params.weakestDim}】。`,
    `社交可以少一點表演，多一點核對。重要關係先過「${params.hdAuthority}」，再談要不要把時間交出去。`,
    `今年感情與人際先把【${params.weakestDim}】守穩，並靠近帶【${params.primaryXi}】氣場的少數人。`,
    `挑對同行者比擴大通訊錄更值錢：多和帶【${params.primaryXi}】氣場的夥伴深聊，重要承諾一律照「${params.hdAuthority}」走。`,
    `面對情感或合夥邀約，先看對方是否尊重你在【${params.weakestDim}】上的節奏，再用「${params.hdAuthority}」做最後把關。`,
    `核心關係首重長期誠實度，${params.dayMasterStem}${dm.element}日主今年把心力留給同頻少數人，避開過度拉扯。`,
    `互動越是重要的對象，越需要先把底線與期待講明白，讓「${params.hdAuthority}」替你在【${params.weakestDim}】守住餘裕。`,
    `真誠不代表無條件妥協，今年優先篩掉耗神的客套局，把好狀態留給帶【${params.primaryXi}】特質的盟友。`,
    `遇見需要立刻承諾的關係或合作時先停一拍，核對完【${params.weakestDim}】的承載量再點頭最安心。`,
    `把時間投資在願意雙向奔赴的人身上，${params.dayMasterStem}${dm.element}配上「${params.hdAuthority}」最不怕孤單，只怕勉強。`,
    `今年人脈策略走精簡路線：守穩【${params.weakestDim}】界線，只對說話算話、帶【${params.primaryXi}】氣場的對象敞開核心資源。`,
  ]);

  const vedicNote =
    params.vedicMahadasha && params.vedicAntardasha
      ? `印度吠陀大運正處「${params.vedicMahadasha} × ${params.vedicAntardasha}」`
      : "印度月宿節律平穩推進";
  const profNote = params.profectionHouse
    ? `希臘歲運啟動第 ${params.profectionHouse} 宮（主星 ${params.profectionLord || "年度主星"}）`
    : "西洋行運穩步推進";
  const sadePart = params.sadeSatiLabel ? `（土星狀態：${params.sadeSatiLabel}）` : "";
  const mercPart = params.mercuryPhaseLabel ? `，近期水星處於「${params.mercuryPhaseLabel}」` : "";
  const routine = wellness.practicalRoutine.replace(/[。．.]+$/u, "");
  const annualRhythmAndWellness = pickVernacularVariant(seed + ":rhythm-well", [
    `${params.targetYear} 年的時間軸上，${profNote}、${vedicNote}${sadePart}${mercPart}。身心保養方面，今年最該留意【${params.watchElement}】行過勞訊號，日常建議直接落實：${routine}。重要辦公或談判優先借勢利方【${params.auspiciousDirection}】。`,
    `把 ${params.targetYear} 年拆成時序來看：${profNote}，同時${vedicNote}${sadePart}${mercPart}。體感調養宜顧好【${params.watchElement}】行節律（${routine}），關鍵行程多朝【${params.auspiciousDirection}】借力。`,
    `年度行運由${profNote}與${vedicNote}${sadePart}共同定拍${mercPart}。平常記得提前預防【${params.watchElement}】行耗損，落實「${routine}」，辦公與洽談優先選在【${params.auspiciousDirection}】。`,
    `今年雙線時序交會於${profNote}及${vedicNote}${sadePart}${mercPart}。先把【${params.watchElement}】行回血習慣（${routine}）排進每週固定行事曆，搭配【${params.auspiciousDirection}】方位最穩。`,
    `從時間軸核對，${vedicNote}${sadePart}搭上${profNote}${mercPart}，提醒你兼顧進度與續航。留意【${params.watchElement}】行疲勞訊號，實行「${routine}」，重要決策借勢【${params.auspiciousDirection}】。`,
    `今年體能與節奏管理不可分家：${profNote}、${vedicNote}${sadePart}${mercPart}。針對【${params.watchElement}】行落實日常保養（${routine}），工作與會談座位朝向【${params.auspiciousDirection}】更易聚焦。`,
    `時序面上${profNote}並走${vedicNote}${sadePart}${mercPart}。日常先防【${params.watchElement}】行透支，照著「${routine}」穩住體感，並多利用【${params.auspiciousDirection}】作為利方。`,
    `${params.targetYear} 年順應${profNote}與${vedicNote}${sadePart}的步調${mercPart}，能省下不少逆風耗力。身心照顧聚焦【${params.watchElement}】行（${routine}），洽談推進優先取【${params.auspiciousDirection}】。`,
  ]);

  const routineShort = wellness.practicalRoutine.slice(0, 32);
  const hdVarPart = params.hdVariablesCode ? `（對齊你的四箭頭生活碼 ${params.hdVariablesCode}）` : "";
  const quickCheckpoints = [
    pickVernacularVariant(seed + ":cp1", [
      `放大主場：優先把主力投入「${params.strongestDim}」，善用【${params.primaryXi}】行資源與【${params.auspiciousDirection}】方位借勢。`,
      `集中火力：今年先攻「${params.strongestDim}」，配合【${params.primaryXi}】行脈絡並在【${params.auspiciousDirection}】借力。`,
      `順風落點：把代表作放進「${params.strongestDim}」，資源調度優先貼近【${params.primaryXi}】行與【${params.auspiciousDirection}】。`,
      `主軸優先：鎖定「${params.strongestDim}」持續交付，善用【${params.primaryXi}】行優勢並朝【${params.auspiciousDirection}】推進。`,
      `長板變現：核心時間留給「${params.strongestDim}」，主動連結【${params.primaryXi}】行場景與【${params.auspiciousDirection}】方位。`,
      `高回報區：先深耕「${params.strongestDim}」這個順風口，搭配【${params.primaryXi}】行資源與【${params.auspiciousDirection}】佈局。`,
    ]),
    pickVernacularVariant(seed + ":cp2", [
      `決策濾網：重大簽約、跳槽或合夥前，一律先過人類圖「${params.hdAuthority}」檢核，絕不倉促拍板。`,
      `拍板節奏：遇到關鍵選擇先回到「${params.hdAuthority}」確認體感，不因人情催促當場答應。`,
      `授權把關：所有不可逆承諾都先經過人類圖「${params.hdAuthority}」，寧可多核對一晚也不搶快。`,
      `內在準繩：大額合作與關係轉折一律以「${params.hdAuthority}」作為最終放行鍵。`,
      `冷靜過篩：面對高誘因邀約時先啟用「${params.hdAuthority}」停看聽，對頻再出手。`,
      `啟動條件：確保每項重大決定都通過「${params.hdAuthority}」核對，減少事後反悔成本。`,
    ]),
    pickVernacularVariant(seed + ":cp3", [
      `風險止損：針對十脈偏弱的「${params.weakestDim}」提前設好停損線與緩衝金，避開人情壓力決策。`,
      `防線預設：把「${params.weakestDim}」列為年度風控重點，先留備援與底線再談擴張。`,
      `減耗邊界：在「${params.weakestDim}」相關事務上預先寫清上限，不替超出負荷的承諾買單。`,
      `穩健墊底：面對偏弱的「${params.weakestDim}」宜採取小步試錯，保留退場彈性與現金緩衝。`,
      `弱區保護：今年少在「${params.weakestDim}」上硬扛面子，把風險控在可承擔範圍內。`,
      `安全護欄：針對「${params.weakestDim}」建立書面檢核表，避免疲勞或衝動時失守。`,
    ]),
    pickVernacularVariant(seed + ":cp4", [
      `身心回血：每週固定落實【${params.watchElement}】行回血習慣（${routineShort}…）${hdVarPart}，狀態穩了判斷自然準。`,
      `體感保養：固定排入【${params.watchElement}】行調養（${routineShort}…）${hdVarPart}，守住精力底盤。`,
      `續航節律：每週檢視【${params.watchElement}】行負荷並執行「${routineShort}…」${hdVarPart}，避免慢性透支。`,
      `能量補給：優先照顧【${params.watchElement}】行訊號（${routineShort}…）${hdVarPart}，把好體力留給關鍵決策。`,
      `日常修復：把【${params.watchElement}】行修復清單（${routineShort}…）${hdVarPart}變成固定作息錨點。`,
      `穩態養氣：落實【${params.watchElement}】行舒壓節奏（${routineShort}…）${hdVarPart}，頭腦清亮自然選對路。`,
    ]),
  ];

  return {
    coreEdge,
    wealthAndCareerPlaybook,
    loveAndSocialGuide,
    annualRhythmAndWellness,
    quickCheckpoints,
  };
}

export function getDayMasterVernacular(stem: string): DayMasterVernacularProfile {
  return DAY_MASTER_VERNACULAR_DB[stem] || DAY_MASTER_VERNACULAR_DB["甲"];
}

export function getElementWellnessVernacular(el: ElementName): ElementWellnessVernacular {
  return ELEMENT_WELLNESS_VERNACULAR_DB[el] || ELEMENT_WELLNESS_VERNACULAR_DB["土"];
}

export interface PythagoreanClassicalNarrative {
  num: number;
  title: string;
  classicalPrinciple: string;
  plainNarrative: string;
  practice: string;
  citation: string;
}

/**
 * 古典畢達哥拉斯數秘敘事（1–9 與大師數 11／22／33）。
 * 既有 LIFE_PATH_12_DB 仍留在 fengShuiAndCyclesDB.ts，本表只補敘事層。
 */
export const PYTHAGOREAN_CLASSICAL_NARRATIVE_DB: readonly PythagoreanClassicalNarrative[] = [
  { num: 1, title: "一為始源", classicalPrinciple: "畢達哥拉斯學派以一為點與始源，萬物由此展開，尚未分裂為對立。", plainNarrative: "生命靈數一提醒你先站穩自己的位置。開創可以很小，但必須由你本人按下第一下。", practice: "今天只啟動一件由你署名的小事，並寫下完成標準。", citation: "依據：古典畢達哥拉斯數秘・一為單子之始" },
  { num: 2, title: "二為對偶", classicalPrinciple: "二為第一個偶數，象徵對偶、反射與需要另一端才能成立的關係。", plainNarrative: "二號人擅長聽見另一端。合作前先確認自己的底線，調和才不會變成委屈。", practice: "找一位可信的人核對你正在猶豫的決定，並保留最後決定權。", citation: "依據：古典畢達哥拉斯數秘・二為對偶" },
  { num: 3, title: "三為和諧初成", classicalPrinciple: "三結合一與二，古典幾何以三角為最穩的平面形。", plainNarrative: "三號能量適合表達、示範與把想法說成別人聽得懂的故事。", practice: "把一個點子講給外行人聽，看對方能否覆述重點。", citation: "依據：古典畢達哥拉斯數秘・三角為穩" },
  { num: 4, title: "四為四方之基", classicalPrinciple: "四對應四方與四元素，象徵可測量、可站立的基礎。", plainNarrative: "四號人靠秩序累積信用。制度是為了讓生活站得住，不是為了把自己鎖死。", practice: "替本週排出四個固定時段：工作、休息、關係、身體。", citation: "依據：古典畢達哥拉斯數秘・四方與四元" },
  { num: 5, title: "五為人與變動", classicalPrinciple: "五居一至九之中，古典傳統常以五配人與感官，象徵變動中的選擇。", plainNarrative: "五號人在變動裡最清醒。自由要配一條主線，否則力氣會散掉。", practice: "本週只保留兩條主線，其餘邀約先記下來、不立刻答應。", citation: "依據：古典畢達哥拉斯數秘・五居中" },
  { num: 6, title: "六為完全數之和", classicalPrinciple: "六是第一個完全數，等於其真因數之和（1+2+3），古典視為和諧與責任。", plainNarrative: "六號人容易成為照顧者。先把自己的容器裝滿，才有餘力照顧別人。", practice: "今天先完成一件照顧自己的事，再回應他人的請求。", citation: "依據：古典畢達哥拉斯數秘・六為完全數" },
  { num: 7, title: "七為探究之數", classicalPrinciple: "七在古典傳統中常配七日周期與內省，象徵向內求證。", plainNarrative: "七號人需要安靜才能想清楚。洞見要寫下來或說出來，才不會停在腦中。", practice: "安排一段不被打擾的閱讀或散步，結束後寫下三句結論。", citation: "依據：古典畢達哥拉斯數秘・七與周期" },
  { num: 8, title: "八為立方與權衡", classicalPrinciple: "八為二的立方，古典幾何視為立體穩固，也象徵交換與權衡。", plainNarrative: "八號人看得見資源流動。成果要配信用，數字漂亮但承諾落空，庫就守不住。", practice: "核對一筆帳或一份承諾，確認數字與實際交付一致。", citation: "依據：古典畢達哥拉斯數秘・立方之八" },
  { num: 9, title: "九為完成與回返", classicalPrinciple: "九為個位數之終，古典視為一周完成後準備回到一。", plainNarrative: "九號人看得遠。願景要收成一件可驗證的小事，否則容易停在理想。", practice: "結束一件拖延已久的小事，為下一輪騰出空間。", citation: "依據：古典畢達哥拉斯數秘・九為一周之終" },
  { num: 11, title: "十一為未化簡的橋", classicalPrinciple: "大師數保留雙位數，象徵尚未化簡的張力：既是二的合作，也是更高的直覺要求。", plainNarrative: "十一號人感受力強。直覺要配日常紀律，否則敏感會變成內耗。", practice: "把一個直覺寫成可檢查的假設，並用一天去驗證。", citation: "依據：古典畢達哥拉斯數秘・大師數保留張力" },
  { num: 22, title: "二十二為構築", classicalPrinciple: "二十二呼應字母與工藝之數，象徵把宏圖建成可居住的結構。", plainNarrative: "二十二號人能把理想做成工程。大目標要拆成階段，並找得到能一起扛的人。", practice: "把一個大目標拆成三個本月可完成的里程碑。", citation: "依據：古典畢達哥拉斯數秘・構築之二十二" },
  { num: 33, title: "三十三為教導", classicalPrinciple: "三十三在後世數秘中被視為教導與療癒之數，根數仍回到六的責任。", plainNarrative: "三十三號人容易承接他人課題。教導要以作品與示範為主，避免把自己耗盡。", practice: "只答應一件你真正能持續陪伴的事，其餘溫柔拒絕。", citation: "依據：古典畢達哥拉斯數秘・教導之三十三" },
];
