/**
 * Action & Narrative Playbook Database (v9.69)
 *
 * Pure leaf knowledge module providing diverse, non-templated Traditional Chinese
 * narrative pools and tactical playbooks across:
 * 1. Daily Tarot (4 Elements × Upright/Reversed × 4 deterministic daily variants + Arcana tier cues)
 * 2. Tarot Two-Path Decision Spread (Elemental synergy/contrast dynamics + score-gap verdicts)
 * 3. Fortune K-Line Quantitative Regimes (5 multi-year market regimes + tactical stances)
 * 4. Xuan Kong Flying Stars × BaZhai MingGua (9 Stars × Personal Match modern space actions)
 *
 * Editorial Standard: Zero-Emoji, Zero-Boilerplate, Zero contrast-cliche templates, Traditional Chinese (zh-TW).
 */

export type TarotElement4 = "火" | "水" | "風" | "土";

export interface DailyTarotVariant {
  focusArena: string;
  microAction: string;
  gentleCaution: string;
}

export interface DailyTarotElementPool {
  upright: DailyTarotVariant[];
  reversed: DailyTarotVariant[];
}

export const DAILY_TAROT_PLAYBOOK_DB: Record<TarotElement4, DailyTarotElementPool> = {
  火: {
    upright: [
      {
        focusArena: "行動破冰・搶佔先手",
        microAction: "挑一件你猶豫許久的待辦事項，今天就先推進最關鍵的前 15 分鐘，讓靈感直接落地為可視進度。",
        gentleCaution: "火元素順行時推進力極強，記得把力氣集中在最能產出結果的單一主戰場，避免同時開太多支線分散火力。",
      },
      {
        focusArena: "能見度與主動提案",
        microAction: "主動發出一則關鍵提案、邀約或進度回報，把你近期的構想放到對的人眼前，今天容易獲得正向回應。",
        gentleCaution: "表達熱忱之餘也替對方留出思考空間，話講到七分精準、留三分緩衝，合作節奏會更流暢。",
      },
      {
        focusArena: "創作爆發・動能點火",
        microAction: "為自己留出一段不被訊息打斷的 45 分鐘衝刺檔期，先完成粗稿或原型，再留到明天細修。",
        gentleCaution: "高能量時段最怕被臨時雜務切碎，善用靜音與番茄鐘保護你的專注高峰。",
      },
      {
        focusArena: "突破慣性・勇於表態",
        microAction: "在今天的一場對話或選擇中，直接說出你真正的優先順序與立場，減少委婉猜測帶來的時間損耗。",
        gentleCaution: "果斷表態時語氣保持穩健溫和，讓對方感受到你的篤定與誠意，減少不必要的防衛反應。",
      },
      {
        focusArena: "熱度聚焦・俐落交付",
        microAction: "選定今天最能創造價值的一項輸出，設定 60 分鐘倒數計時完成初版並立刻送出檢視。",
        gentleCaution: "行動力滿檔時容易忽略收尾檢查，送出前花三分鐘核對日期、金額與對象就能零失誤。",
      },
      {
        focusArena: "開局帶風・資源響應",
        microAction: "主動替一個卡住多日的討論提出兩套具體選項，讓大家從空轉直接進入拍板。",
        gentleCaution: "帶頭衝刺之餘留意夥伴節奏，留出確認共識的空檔會讓後續執行更省力。",
      },
    ],
    reversed: [
      {
        focusArena: "節能降速・避免衝動",
        microAction: "今天做任何重要承諾前，替自己多留 15 分鐘冷靜期，確認體力與時間餘裕再點頭答應。",
        gentleCaution: "火氣逆行時容易因急於求成而透支耐性，把節奏放慢半拍，反而能看清真正值得投入的方向。",
      },
      {
        focusArena: "內部校準・重整順序",
        microAction: "從今天的清單中主動刪掉兩件「看似緊急、實則低回報」的瑣事，把精力留給最核心的一件事。",
        gentleCaution: "暫時的停頓代表系統正在重新蓄能，給自己一段安靜的恢復空間，比硬撐著趕進度更有效率。",
      },
      {
        focusArena: "情緒降溫・以退為進",
        microAction: "遇到語氣急躁或進度延誤的狀況時，先做三次深呼吸再回覆訊息，把焦點拉回具體解法。",
        gentleCaution: "避免在疲憊或煩躁時對關鍵合作下定論，等晚上或隔日思緒澄明後再做拍板。",
      },
      {
        focusArena: "微步收尾・穩住手感",
        microAction: "不急著開新坑，今天專心把一件已經完成八成的小任務收尾歸檔，找回踏實的掌控感。",
        gentleCaution: "別拿今天的低檔手感去否定長期的累積，允許能量有自然起伏，才能走得長遠。",
      },
      {
        focusArena: "蓄力整隊・精簡支線",
        microAction: "把本週待辦依重要性重排，暫停一項消耗大卻看不見回報的支線，替主力目標騰出氧氣。",
        gentleCaution: "逆位火氣提醒你保存體力，晚上提早半小時遠離螢幕能讓隔日手感迅速回溫。",
      },
      {
        focusArena: "沉著應對・以靜制動",
        microAction: "面對催促或突發改動時，先問清楚底線與截止時間再回應，避免被他人焦慮牽著走。",
        gentleCaution: "把力氣用在可控的步驟上，急躁只會放大摩擦，穩住氣息反而更早收工。",
      },
    ],
  },
  水: {
    upright: [
      {
        focusArena: "深度連結・溫暖對話",
        microAction: "主動關心一位近期在意的夥伴或親友，發一則真誠具體的問候，今天的人際共鳴特別敏銳。",
        gentleCaution: "同理他人的同時也要守好自己的情緒邊界，傾聽即可，無須替對方把所有課題都攬到自己肩上。",
      },
      {
        focusArena: "直覺洞察・靜心聆聽",
        microAction: "留給自己 20 分鐘不看螢幕的獨處散步或茶歇，把浮現的直覺靈感快速記在備忘錄裡。",
        gentleCaution: "感性敏銳的日子容易被環境氛圍牽動，挑一個讓你感到安定的空間工作，思緒會格外清澈。",
      },
      {
        focusArena: "美感滋養・療癒修復",
        microAction: "替今天安排一個具體的感官修復儀式——聽一張喜歡的專輯、泡杯好茶或整理居家角落。",
        gentleCaution: "順流時別忘了把好狀態分享給身邊的人，也記得為明天預留充足的睡眠時間。",
      },
      {
        focusArena: "柔中帶剛・化解分歧",
        microAction: "若近期有略顯僵硬的溝通，今天適合用理解對方顧慮的語氣重新開啟對話，容易找到雙贏台階。",
        gentleCaution: "釋出善意之餘仍要清楚表達底線，溫柔與原則並行才是最長久的相處之道。",
      },
      {
        focusArena: "靈感沉澱・溫和表達",
        microAction: "把心裡醞釀多日的一段想法寫成三行簡短筆記，今天特別適合用文字整理微妙的感受。",
        gentleCaution: "感性流動順暢時別急著追求標準答案，讓思緒像茶湯一樣自然舒展，靈感自會浮現。",
      },
      {
        focusArena: "柔中帶韌・關係升溫",
        microAction: "對一位長期支持你的同事或親友說出一句具體的感謝，小小的真誠就能放大信任回流。",
        gentleCaution: "關照他人情緒之餘，也留半小時給自己安靜獨處，維持內在水位充盈。",
      },
    ],
    reversed: [
      {
        focusArena: "情緒釐清・事實分離",
        microAction: "把腦中反覆盤旋的擔憂寫在紙上，分成「已發生的事實」與「尚未發生的假設」兩欄逐條檢視。",
        gentleCaution: "水元素逆行容易放大微小的語氣細節，先求證再解讀，能省去大半不必要的內耗。",
      },
      {
        focusArena: "能量設界・減少消耗",
        microAction: "今天婉拒一場讓你感到勉強的聚會或額外請託，把晚間時間留給真正能替你充電的事。",
        gentleCaution: "照顧自己的狀態是穩定輸出的前提，適當說「今天先不方便」反而能讓關係更健康。",
      },
      {
        focusArena: "消化疲憊・溫和自處",
        microAction: "多喝溫水、提早 30 分鐘放下手機準備入睡，用身體節律的安穩來撫平心頭的雜訊。",
        gentleCaution: "情緒尚未沉澱前，暫緩做重大感情表態或衝動消費，讓心緒自然回溫再行動。",
      },
      {
        focusArena: "誠實自省・釋放執念",
        microAction: "問自己一個直接的問題：「這件事我最在意的是結果本身，還是別人的眼光？」寫下第一個直覺答案。",
        gentleCaution: "把注意力從外在評價收回到自身需求，步調自然會重新踏實起來。",
      },
      {
        focusArena: "情緒濾網・抽離雜訊",
        microAction: "若某段對話讓你感到疲憊，先禮貌告知稍晚回覆，去喝杯溫水或散步十分鐘再整理回應。",
        gentleCaution: "水象逆位容易放大他人無心的語氣，把事實與猜測分開寫下來，心情立刻踏實許多。",
      },
      {
        focusArena: "回歸日常・安定身心",
        microAction: "今晚刻意簡化睡前行程，減少社群滑動，用熱水澡或閱讀十頁紙本書替神經降溫。",
        gentleCaution: "不必勉強自己時刻保持高同理狀態，適度保留安靜空間才是長久的溫柔。",
      },
    ],
  },
  風: {
    upright: [
      {
        focusArena: "清晰決策・條理梳理",
        microAction: "用三行重點整理出今天最重要的目標與交付標準，並同步給關鍵協作者，能大幅減少往返確認。",
        gentleCaution: "思維轉速快的日子容易同時冒出許多新點子，先把最核心的方案定稿，其餘先收進靈感庫。",
      },
      {
        focusArena: "資訊整合・精準表達",
        microAction: "花 20 分鐘把近期零散的筆記、檔案或合約條款整理成一份清晰清單，你的判斷力會立刻提升。",
        gentleCaution: "講求邏輯效率的同時，留意溝通語氣的溫度，先肯定再給建議更容易被採納。",
      },
      {
        focusArena: "跨界交流・拓展視野",
        microAction: "閱讀一篇與你目前課題相關的深度長文，或向不同領域的朋友請教一個具體問題，今天易得關鍵啟發。",
        gentleCaution: "吸收新知後記得轉化為一個可執行的小步驟，避免停留在紙上談兵的討論層次。",
      },
      {
        focusArena: "果斷取捨・建立框架",
        microAction: "替一項懸而未決的選擇設定明確的評估指標與截止時間，今天非常適合拍板結構性規則。",
        gentleCaution: "理性分析已足夠充分時，就勇敢往前跨出一步，別讓過度推演拖慢了原本的順風局。",
      },
      {
        focusArena: "思維串聯・精準破題",
        microAction: "把今天最複雜的議題畫成一張三點結構清單，釐清因果後立刻就能找到最省力的切入點。",
        gentleCaution: "想法源源不絕的日子記得及時收斂，挑出最可行的一案先落地，勝過同時推演五套方案。",
      },
      {
        focusArena: "清澈對話・跨界共鳴",
        microAction: "主動約一場 15 分鐘的快節奏交流或線上討論，交換彼此近況容易帶出意料之外的解法。",
        gentleCaution: "保持邏輯清晰的同時加一點人情溫度，對方會更願意全力配合你的節奏。",
      },
    ],
    reversed: [
      {
        focusArena: "資訊斷食・減噪聚焦",
        microAction: "關掉非必要通知兩小時，停止反覆滑動比較他人進度，專心把手邊最重要的一件任務做完。",
        gentleCaution: "風元素逆行時最容易陷入腦內過度模擬，與其反覆想十種假設，不如先做一個小驗證。",
      },
      {
        focusArena: "慢說多聽・避免誤解",
        microAction: "發出重要文字訊息前多讀一遍，確認措辭是否過於尖銳或跳躍，必要時改用語音或當面說清。",
        gentleCaution: "資訊未齊全前先保留判斷，給自己多半天收集證據，能避開一時口快造成的摩擦。",
      },
      {
        focusArena: "思緒落地・紙筆減壓",
        microAction: "把腦袋裡所有待辦一次倒在紙上，圈出唯一必須今天完成的一項，其餘全部排進明天以後。",
        gentleCaution: "當思緒打結時，離開螢幕去活動筋骨 10 分鐘，往往比坐在原地苦思更快找到突破口。",
      },
      {
        focusArena: "校對細節・防微杜漸",
        microAction: "檢查今天的行程時間、附件連結與數字細節，多花三分鐘覆核能替你省下後續返工。",
        gentleCaution: "放慢切換任務的頻率，一次只處理一個視窗，心神會穩健得多。",
      },
      {
        focusArena: "資訊減法・靜腦降噪",
        microAction: "關掉非必要推播與多餘分頁兩小時，只留一個視窗專心處理當前最重要的文件或決策。",
        gentleCaution: "思緒打結時越想越容易原地打轉，先動手做一件具體小事，反而能讓大腦重新通暢。",
      },
      {
        focusArena: "慢寫核對・減少誤解",
        microAction: "發送關鍵信件或合約回覆前，朗讀一遍確認語氣與數字無誤，能省下後續反覆溝通。",
        gentleCaution: "今天別急著為所有未定案下結論，把待確認項目列成問題清單交給明天處理更穩妥。",
      },
    ],
  },
  土: {
    upright: [
      {
        focusArena: "務實築基・資產盤點",
        microAction: "花 15 分鐘檢視本週財務支出、專案里程碑或桌面動線，把一件基礎工程打理到俐落有序。",
        gentleCaution: "穩健推進時保持適度彈性，當出現更好的方法時，允許自己微調流程而非墨守成規。",
      },
      {
        focusArena: "品質交付・長期複利",
        microAction: "把今天的一項核心產出多打磨一個細節層次，踏實的交付品質會在接下來幾週為你帶來口碑回報。",
        gentleCaution: "專注耕耘的同時也別忘了對外同步進度，讓你的默默付出被關鍵對象確實看見。",
      },
      {
        focusArena: "身體節律・穩定續航",
        microAction: "規律吃一頓均衡正餐並安排 20 分鐘伸展或快走，今天把體能底盤顧好，效率會自然翻倍。",
        gentleCaution: "避免把行事曆塞到毫無縫隙，留出緩衝時段才能從容應對突發需求。",
      },
      {
        focusArena: "資源整合・落袋為安",
        microAction: "針對已談妥的合作或專案，今天主動確認合約、款項或交付節點，讓成果穩妥落袋。",
        gentleCaution: "重視安全感是好事，但在已驗證可行的機會面前，也別因為過度保守而錯失擴大格局的時機。",
      },
      {
        focusArena: "複利深耕・質感交付",
        microAction: "挑出一件會影響未來三個月效率的基礎建設（範本、帳目、排程），今天花 30 分鐘一次理順。",
        gentleCaution: "務實推進之餘別忘了抬頭看大方向，偶爾替既定流程做微幅升級能讓成果翻倍。",
      },
      {
        focusArena: "資源盤點・穩健收成",
        microAction: "檢視手邊進行中的專案進度與收款節點，主動推一把已經九成完工的項目完成交付。",
        gentleCaution: "土象順行講求節奏穩定，維持規律用餐與補水，下午的判斷品質會明顯高人一等。",
      },
    ],
    reversed: [
      {
        focusArena: "破除完美・先求完成",
        microAction: "挑一件因為想做到滿分而遲遲沒交出去的事，今天就先交付 80 分可用版本，後續再逐步迭代。",
        gentleCaution: "土元素逆行容易帶來拖延或固守舊習慣的阻力，先讓齒輪轉動起來，遠比原地等待理想條件更重要。",
      },
      {
        focusArena: "斷捨離・減輕包袱",
        microAction: "清理掉一個堆滿雜物的抽屜、桌面或過期訂閱項目，替生活與現金流騰出新的呼吸空間。",
        gentleCaution: "別把時間耗在已經沒有回報的沉沒成本上，適度止損是保護長期資源的明智之舉。",
      },
      {
        focusArena: "檢視負荷・拒絕透支",
        microAction: "盤點本週讓你最感吃力的兩項承諾，思考哪些可以延後、簡化或請夥伴分擔。",
        gentleCaution: "疲勞累積到臨界點時效率會急遽下降，今天把休息當作正式排程來執行。",
      },
      {
        focusArena: "微調預算・守穩現金",
        microAction: "今天暫緩非必要的大額採購或高風險承諾，先核對現有資源水位再做下一步規劃。",
        gentleCaution: "節奏稍慢的時期正好用來檢查底層漏洞，穩住基本盤就能在下一波順風來臨時快速起跳。",
      },
      {
        focusArena: "鬆綁完美・小步推進",
        microAction: "對一件遲遲無法動工的任務設定「先做 60 分初稿」的門檻，先動起來再逐步微調。",
        gentleCaution: "過度追求一次到位容易形成拖延，允許首版留有修訂空間，進度反而比預期更快。",
      },
      {
        focusArena: "整理邊界・輕裝前行",
        microAction: "花 15 分鐘清理桌面與手機相簿或待辦清單，外在秩序一清爽，內在壓力也跟著減半。",
        gentleCaution: "別把所有責任都默默扛在肩上，適時提出分工或調整時程，合作才能走得長久。",
      },
    ],
  },
};

export const DAILY_ARCANA_TIER_META: Record<
  "major" | "court" | "minor_early" | "minor_mid" | "minor_late",
  { phaseTag: string; framing: string }
> = {
  major: {
    phaseTag: "大阿爾克那・核心轉折提示",
    framing: "今天抽到大阿爾克那主牌，象徵這件事牽動較深層的長期課題與自我校準。",
  },
  court: {
    phaseTag: "宮廷人物牌・人際互動鏡像",
    framing: "宮廷牌現身代表今日關鍵在「人的態度與溝通姿態」——留意身邊對應特質的對象，或調整你對外的應對角色。",
  },
  minor_early: {
    phaseTag: "初階啟動期（Ace–3）・起勢播種",
    framing: "牌面落於初階數字，重心放在萌芽、試水溫與打好起手式，重質不重快。",
  },
  minor_mid: {
    phaseTag: "中階建構期（4–7）・磨合校驗",
    framing: "牌面落於中段數字，代表事件進入結構調整與耐力考驗，適合檢視規則與修正偏差。",
  },
  minor_late: {
    phaseTag: "高階收束期（8–10）・成果驗收",
    framing: "牌面落於收尾數字，意味著前期的累積正在顯化結果，宜專注收斂交付與總結經驗。",
  },
};

// =============================================================================
// 2. Tarot Two-Path Decision Spread Synthesis Playbooks
// =============================================================================

const ELEMENT_PAIR_DYNAMICS: Record<string, string> = {
  "火-火": "兩條路徑皆由火元素驅動，節奏明快且考驗執行爆發力，差別在於哪一條更能維持長線續航。",
  "土-土": "兩條路徑皆屬土元素務實基調，比拼的是資源累積速度、風險下限與長期複利結構。",
  "風-風": "兩條路徑皆由風元素主導，勝負關鍵在於資訊透明度、談判條款與策略彈性。",
  "水-水": "兩條路徑皆偏重水元素感受與關係連結，選擇時最該誠實面對內心認同感與情緒負荷。",
  "火-土": "A/B 呈現「火（快速開局）與土（穩健深耕）」的節奏對照：一邊重突破速度，一邊重底盤累積。",
  "火-風": "A/B 呈現「火（行動衝刺）與風（策略佈局）」的互補張力：火風相助，先謀定再動手最有利。",
  "火-水": "A/B 呈現「火（外放推進）與水（內在滋養）」的冷暖拉鋸：需權衡效率目標與身心感受的平衡。",
  "土-風": "A/B 呈現「土（落實執行）與風（彈性變通）」的結構對比：一邊看重確定性，一邊看重選擇權。",
  "土-水": "A/B 呈現「土（務實回報）與水（人情共鳴）」的滋養組合：水土相融，兼顧收益與信任者勝出。",
  "風-水": "A/B 呈現「風（理性分析）與水（直覺感受）」的雙軌對話：宜把直覺轉化為可驗證的具體條件。",
};

export function describeTarotElementContrast(elA: TarotElement4, elB: TarotElement4): string {
  const pair = [elA, elB].sort().join("-");
  return (
    ELEMENT_PAIR_DYNAMICS[pair] ||
    ELEMENT_PAIR_DYNAMICS[`${elA}-${elB}`] ||
    `方案 A 偏「${elA}」元素節奏，方案 B 偏「${elB}」元素節奏，可依你當下的資源餘裕與風險承受度取捨。`
  );
}

export function buildTarotBlindspotAction(
  blindspotCardName: string,
  blindspotElement: TarotElement4,
  isReversed: boolean
): string {
  const dirCue = isReversed
    ? "逆位顯示此風險藏在尚未明說的假設或延遲反應裡"
    : "正位顯示此變數已浮上檯面，只要提前設好機制即可化解";
  const byEl: Record<TarotElement4, string> = {
    火: "把時間表與交付責任寫成書面里程碑，避免高估衝刺速度而低估緩衝成本。",
    土: "先核對實際現金流、合約條款與人力上限，別用口頭承諾取代白紙黑字。",
    風: "針對關鍵利害關係人做一次 15 分鐘的對齊確認，把模糊前提全部攤開講清。",
    水: "區分「人情期待」與「客觀回報」，避免因為不好意思拒絕而承擔失衡條件。",
  };
  return `盲點牌「${blindspotCardName}」（${dirCue}）：${byEl[blindspotElement]}`;
}

// =============================================================================
// 3. Fortune K-Line Quantitative Regime Playbooks
// =============================================================================

export interface KLineRegimeGuidance {
  regimeTag: "主升擴張格局" | "穩健蓄能格局" | "高波動洗盤格局" | "深蹲轉折格局" | "均衡盤整格局";
  regimeTone: "jade" | "gold" | "cinnabar" | "indigo";
  regimeSummary: string;
  regimeAction: string;
}

export function classifyKLineRegime(params: {
  avgScore: number;
  bullRatioPct: number;
  volatilityIndex: number;
  maxDrawdownDrop: number;
  recentSpread: number; // latest MA5 - MA10
}): KLineRegimeGuidance {
  const { avgScore, bullRatioPct, volatilityIndex, maxDrawdownDrop, recentSpread } = params;

  if (avgScore >= 68 && bullRatioPct >= 55) {
    return {
      regimeTag: "主升擴張格局",
      regimeTone: "jade",
      regimeSummary: `區間均線中樞達 ${avgScore} 分且陽線佔比 ${bullRatioPct}%，整體處於順風複利軌道${recentSpread > 1.5 ? "，近期短均線亦高於長均線，動能持續放大" : ""}。`,
      regimeAction: "適合把主力資源集中在高天花板賽道，逢回檔年視為加碼佈局與升級團隊的窗口。",
    };
  }

  if (volatilityIndex >= 18 || maxDrawdownDrop >= 28) {
    return {
      regimeTag: "高波動洗盤格局",
      regimeTone: "cinnabar",
      regimeSummary: `區間年振幅均指達 ${volatilityIndex}、最大回撤 ${maxDrawdownDrop} 分，代表大運流年交錯劇烈，機會與風險高度並存。`,
      regimeAction: "嚴守現金流底倉與停損線，順風年分批落袋為安，高波動年切忌融資加槓桿或情緒化押注。",
    };
  }

  if (avgScore < 58 && recentSpread >= 0) {
    return {
      regimeTag: "深蹲轉折格局",
      regimeTone: "indigo",
      regimeSummary: `區間均線中樞偏低（${avgScore} 分），但近期短期均線已開始向上收斂，呈現先蹲後跳的築底結構。`,
      regimeAction: "現階段以精簡包袱、打磨核心技能與累積現金為主，靜待黃金交叉年份再放大攻勢。",
    };
  }

  if (avgScore >= 62 && volatilityIndex < 15) {
    return {
      regimeTag: "穩健蓄能格局",
      regimeTone: "gold",
      regimeSummary: `均線中樞 ${avgScore} 分搭配低振幅（${volatilityIndex}），屬於少大起大落、靠紀律複利穩步推升的長跑格局。`,
      regimeAction: "發揮長期主義優勢，持續累積專業口碑、固定儲蓄與可複製系統，時間越長優勢越明顯。",
    };
  }

  return {
    regimeTag: "均衡盤整格局",
    regimeTone: "indigo",
    regimeSummary: `均線中樞 ${avgScore} 分、陽線佔比 ${bullRatioPct}%，盤勢呈現攻守交替的區間震盪結構。`,
    regimeAction: "按年份節奏靈活切換：陽線年主動推進代表作與談判，陰線年專注內功覆盤與結構優化。",
  };
}

// =============================================================================
// 4. Xuan Kong Flying Stars × BaZhai MingGua Practical Space Actions
// =============================================================================

const STAR_SPACE_ACTION: Record<number, { boost: string; calm: string }> = {
  1: {
    boost: "適合擺設書桌、洽談席或透明水杯／金屬文鎮，保持光線明亮以催動人緣與貴人流動。",
    calm: "保持該方位通風整潔，避免潮濕積水或雜物堆積，維持靜態收納即可。",
  },
  2: {
    boost: "流年二黑病符入本命吉方，切忌在此動土敲打或放紅紫暖燈；改置銅葫蘆、金屬擺件並重清潔通風。",
    calm: "二黑病符疊合凶方宜極度靜守，忌擺床頭與長時間久坐，保持乾燥潔淨並以金屬質感物件卸土氣。",
  },
  3: {
    boost: "三碧是非星飛臨吉方易生口舌與文件疏漏，可置暖黃燈光或紅紫織品以火泄木氣，簽約談判宜多複核。",
    calm: "三碧疊凶方忌擺大型綠植與雜亂電線，以暖色柔光燈具調和氣場，減少在此進行激烈討論。",
  },
  4: {
    boost: "四綠文昌飛臨吉方大旺考運、寫作與企劃，最適合規劃為閱讀書桌，佐以四支水耕富貴竹或木質收納。",
    calm: "可借流年文昌星氣整理書籍檔案與靜心學習，保持桌面俐落無灰塵即可穩妥取用。",
  },
  5: {
    boost: "五黃廉貞煞星入吉方，今年改以靜養為先：嚴忌鑽牆裝修、重物搬動與紅黃亮飾，改放金屬靜物化泄土煞。",
    calm: "五黃疊凶為年度最高警戒區，務必保持安靜整潔、避免久待與動土，以簡約金屬物件靜置卸煞。",
  },
  6: {
    boost: "六白武曲偏財與權貴星入吉方，極利談判、管理決策與外務拓展，可配置俐落金屬燈具或白水晶提升執行力。",
    calm: "可善用流年六白星氣處理行政歸檔與財務核對，保持動線清爽不阻塞即能借勢轉順。",
  },
  7: {
    boost: "七赤破軍入吉方易生財務漏孔與言語摩擦，宜以清水杯、藍灰織品或簡潔收納收斂金氣，重要合約務必留底。",
    calm: "七赤疊凶忌置尖銳金屬器物與雜亂堆疊，改以深藍／炭灰低彩度軟裝安氣，降低無謂爭執。",
  },
  8: {
    boost: "八白左輔正財星疊合本命吉方，適合設置主力辦公位、收銀／理財文件區，佐以暖白照明與陶瓷器皿聚財。",
    calm: "流年八白財星進駐可適度活絡此區動線與明亮度，保持整潔敞亮便能借流年財氣補益日常。",
  },
  9: {
    boost: "九紫右弼為下元九運當令大旺喜慶星，疊合本命吉方屬年度首選核心位！宜加強暖色光源、常綠植物與高頻使用。",
    calm: "九紫當運旺星可大幅緩解原局壓力，適合以柔和暖燈與清新植栽適度點亮，將此處作為靈感交流角落。",
  },
};

export function buildFengShuiPalaceAction(params: {
  starNumber: number;
  isCenter: boolean;
  isPersonalGood: boolean;
  isStarMalefic: boolean;
  kuaName: string;
  personalLabel?: string;
  personalDesc?: string;
}): { personalNote: string; practicalRemedy: string } {
  const { starNumber, isCenter, isPersonalGood, isStarMalefic, kuaName, personalLabel, personalDesc } = params;
  const starAction = STAR_SPACE_ACTION[starNumber] || STAR_SPACE_ACTION[8];

  if (isCenter) {
    const centerTone = isStarMalefic
      ? "今年中宮入煞星，空間核心區尤忌堆放雜物、重型電器或敲打裝修，保持空曠留白與空氣流通即為上策。"
      : "中宮為全室氣流總樞，今年逢吉星坐鎮，維持客廳／走道中心明亮開闊，能將流年旺氣順暢導引至各個角落。";
    return {
      personalNote: `住宅與辦公空間中樞（${kuaName}總調度點）：${centerTone}`,
      practicalRemedy: isStarMalefic ? starAction.calm : starAction.boost,
    };
  }

  if (isPersonalGood) {
    const modeNote = isStarMalefic
      ? `雖屬本命${kuaName}【${personalLabel}】（${personalDesc}），但今年流年煞星飛臨，宜「先化煞、緩催動」。`
      : `本命${kuaName}【${personalLabel}】與流年吉星雙吉疊旺（${personalDesc}），為今年最值得優先活用的黃金核心方。`;
    return {
      personalNote: modeNote,
      practicalRemedy: starAction.boost,
    };
  }

  const badNote = isStarMalefic
    ? `本命${kuaName}【${personalLabel}】（${personalDesc}）再逢流年煞星，今年以「靜守整潔、避開動土久坐」為最高原則。`
    : `雖屬本命${kuaName}【${personalLabel}】（${personalDesc}），但今年幸得流年吉星進駐化解，可適度借勢作為次要功能區。`;
  return {
    personalNote: badNote,
    practicalRemedy: starAction.calm,
  };
}
