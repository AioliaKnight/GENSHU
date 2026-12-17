/**
 * BaZi & ZiWei Direct Risk, Blind-Spot & Diverse Plain-Language Caution Database
 * (八字 × 紫微斗數：不諱言直斷地雷、忌神／化忌／六煞實戰避雷庫)
 *
 * Brand Principle ("不報喜不報憂"):
 * Never sugarcoat or gloss over structural flaws, JiShen pressure, clashes,
 * Hua-Ji (化忌), Six Malefics (六煞), or low-brightness (落陷) stars.
 * State plainly what goes wrong in real life and give concrete preventive boundaries.
 */

import type { BaziResult, ElementName, ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";

export interface DirectRiskItem {
  id: string;
  severity: "高警戒" | "須留意";
  badge: string;
  title: string;
  whatGoesWrong: string;
  howToAvoid: string;
}

export interface DirectRiskBrief {
  opening: string;
  items: DirectRiskItem[];
}

// =============================================================================
// 1. BAZI DIRECT RISK & CAUTION BANK
// =============================================================================

const BAZI_OPENING_VARIANTS = [
  "這張八字的好處上面已經列得很清楚，以下直接講不修飾的實話——把這幾個最容易踩坑的地方先看懂，比追逐好運更能替你守住成果。",
  "看八字最怕只挑好聽的聽。下面整理出你原局裡真正容易失分、破財或內耗的硬傷，提前設好底線就能少繳很多學費。",
  "以下不打圓場，直接列出這張命盤在金錢、關係、情緒與流年節奏上最須防範的幾個關鍵破口與具體避雷法。",
] as const;

const JISHEN_ELEMENT_TRAPS: Record<
  ElementName,
  readonly { whatGoesWrong: string; howToAvoid: string }[]
> = {
  木: [
    {
      whatGoesWrong: "忌神在木時，最容易犯的錯是「同時開太多條戰線、耳根太軟或好面子答應太多人情」，結果精力被攤薄，真正該賺錢或該深耕的主業反而沒力氣收尾。",
      howToAvoid: "凡是新邀約或新副業，先強制冷靜 48 小時並寫下放棄成本；每次只留兩件核心主線，其餘禮貌推掉。",
    },
    {
      whatGoesWrong: "木為忌神會放大「想得太樂觀、計畫寫得很滿但執行拖泥帶水」的傾向，在木旺流年（虎、兔年或春季）特別容易因人情擔保或盲目擴編而吃虧。",
      howToAvoid: "所有合作與借貸一律走白紙黑字與階段驗收，拒絕任何只靠交情和口頭承諾的案子。",
    },
    {
      whatGoesWrong: "忌木之人情緒憋久了容易轉成肝膽緊繃、偏頭痛或突發暴躁，職場上也容易因為「看不慣但不好意思當面講」而默默扛下別人的爛攤子。",
      howToAvoid: "不合理的要求當下就講清楚邊界，並把規律伸展與早睡當成硬規定，別拿身體去硬撐人情。",
    },
  ],
  火: [
    {
      whatGoesWrong: "忌神在火時，最大的坑就是「一上頭就衝太快」：投資追高、說話太直傷到關鍵人、或是明明還沒查清楚細節就先拍板，事後收拾殘局的成本非常痛。",
      howToAvoid: "大額花費、離職、攤牌或簽約一律設「隔夜冷靜鎖」，情緒有波動的那一天禁止做任何不可逆決定。",
    },
    {
      whatGoesWrong: "火為忌神容易帶來急躁焦慮與面子消費，遇到火旺年份（蛇、馬年或夏季）特別容易為了證明自己而硬扛超額槓桿，或因口舌之快惹來不必要的敵人。",
      howToAvoid: "把重要對話改用文字確認語氣再送出；理財上先鎖死緊急預備金，絕不拿生活底倉去拚短線暴利。",
    },
    {
      whatGoesWrong: "忌火者常陷入「忙得要命卻都在救火」的循環，心血管、睡眠品質與眼壓也容易在連續熬夜衝刺後直接亮紅燈。",
      howToAvoid: "每週強制留出半天不碰工作與社群的降溫時段，遇事先問「這件事三天後還急嗎」再決定要不要立刻回。",
    },
  ],
  土: [
    {
      whatGoesWrong: "忌神在土時，最致命的盲點是「太固執、太慢轉彎、或死守已經沒前景的舊攤子」——明明訊號都亮紅燈了還想再撐看看，結果把時間與現金一起套牢。",
      howToAvoid: "任何專案、投資或關係在開始前就先寫好停損條件，時間或虧損一到就果斷收手，絕不憑感覺硬拗。",
    },
    {
      whatGoesWrong: "土為忌神容易讓人陷入過度擔憂、想太多卻遲遲不動，或把別人的情緒與家務事全攬在自己身上，越扛越覺得沉重委屈，腸胃與代謝也最容易受影響。",
      howToAvoid: "把複雜難題拆成明天就能做完的最小一步，別等完美才啟動；同時練習把別人的責任還給對方。",
    },
    {
      whatGoesWrong: "在土旺流年（龍、狗、牛、羊年），忌土命盤特別容易遇到資產流動性變差、款項卡關或流程拖延，若手上現金水位太低會非常被動。",
      howToAvoid: "忌土之年嚴格控管不動產與長鎖定期投資比例，保持高流動現金底倉，並主動加快應收款催收節奏。",
    },
  ],
  金: [
    {
      whatGoesWrong: "忌神在金時，最容易踩的雷是「過度硬碰硬、非黑即白、講話太犀利沒留餘地」，明明你有理，卻因為語氣太冷硬把原本可以雙贏的合作談成僵局。",
      howToAvoid: "提出修正意見前先肯定對方一個具體優點，把「你這樣不對」換成「我們怎麼改會更省成本」，阻力立刻少一半。",
    },
    {
      whatGoesWrong: "金為忌神也常帶來「過度追求輸贏與控制權」，在金旺流年（猴、雞年或秋季）特別容易出現合約糾紛、官司口舌、交通小擦撞或突發金屬／筋骨外傷。",
      howToAvoid: "重要合約務必逐條檢查違約與解約條款；金旺流月開車與運動放慢半拍，少跟人爭一口意氣之氣。",
    },
    {
      whatGoesWrong: "忌金之人內心常對自己和身邊人設下極高標準，一達不到就陷入冷漠疏離或自我批判，長久下來容易讓親密關係和團隊氣氛變得緊繃。",
      howToAvoid: "區分「原則底線」與「個人偏好」，非原則性的小事允許別人用跟你不一樣的方法完成。",
    },
  ],
  水: [
    {
      whatGoesWrong: "忌神在水時，最常掉進「想太多導致內耗、優柔寡斷錯過窗口，或受一時情緒與旁人話術影響而亂了陣腳」的陷阱，金錢上也容易出現不知不覺漏財的小破口。",
      howToAvoid: "建立每月固定自動轉帳儲蓄與消費上限，重要決策只列三個核心指標評分，分數到了就拍板不再反覆推翻。",
    },
    {
      whatGoesWrong: "水為忌神容易放大逃避心態與邊界模糊：面對難搞的人或感情誘惑時不好意思直接拒絕，最後往往捲進複雜是非或曖昧泥淖裡難以抽身。",
      howToAvoid: "遇到界線不清的合作或關係立刻講明規則，寧願一開始當個講原則的「壞人」，也別事後花十倍力氣善後。",
    },
    {
      whatGoesWrong: "在水旺流年（鼠、豬年或冬季），忌水命盤特別容易感到精神疲乏、睡眠淺或對未來莫名焦慮，若缺乏具體行程支撐很容易陷入原地打轉。",
      howToAvoid: "把生活節奏鎖死在規律運動、曬太陽與固定作息上，用看得到的具體小任務取代空想。",
    },
  ],
};

const STRENGTH_RISK_MAP: Record<
  BaziResult["dayMaster"]["strengthLabel"],
  { severity: "高警戒" | "須留意"; title: string; whatGoesWrong: string; howToAvoid: string }
> = {
  身極旺: {
    severity: "高警戒",
    title: "日主過旺：最忌獨斷硬幹、聽不進逆耳忠言",
    whatGoesWrong: "你的自我主見與抗壓度非常高，這在順境是魄力，但在逆境極容易變成「明知撞牆還要硬撞」、拒絕別人提醒，最後為了一口氣付出不必要的資金或關係代價。",
    howToAvoid: "重大決策前刻意找一位敢對你說真話、性格偏謹慎的夥伴挑毛病；強迫自己把「保留退路」當成高階智慧而非示弱。",
  },
  身旺: {
    severity: "須留意",
    title: "身旺自信高：防過度自信與低估外部風險",
    whatGoesWrong: "做事習慣靠自己扛、節奏推進快，但容易高估自己的掌控力而把戰線拉太長，或忽略團隊與伴侶跟不上你的步調，久了容易孤軍奮戰。",
    howToAvoid: "把一部分執行權與預算審核交給制度或專業夥伴，推進大事前先確認資金與人力緩衝至少留足三成。",
  },
  中和偏旺: {
    severity: "須留意",
    title: "偏旺主動型：防急於求成而略過細節核對",
    whatGoesWrong: "底盤算穩、執行力也不錯，最常見的失誤是在覺得「十拿九穩」的時候放鬆警惕，漏看合約小字、合作方信用或市場反轉訊號。",
    howToAvoid: "越覺得勝券在握的案子，越要做一次反向壓力測試：問自己「如果最壞狀況發生，我輸得起嗎」。",
  },
  中和: {
    severity: "須留意",
    title: "中和平衡格：防過度求穩而錯失關鍵躍升點",
    whatGoesWrong: "原局沒有劇烈失衡，反面代價是容易習慣維持現狀、在該果斷押注或斷捨離的時候猶豫太久，導致好機會被更敢衝的人先拿走。",
    howToAvoid: "每半年主動檢視一次職涯與資產配置，設定明確的「升級觸發線」，條件成熟就別再觀望。",
  },
  中和偏弱: {
    severity: "須留意",
    title: "偏弱重環境：防過度迎合與消耗型人際",
    whatGoesWrong: "你對環境氣氛與他人評價比較敏感，容易因為不好意思拒絕而接下過載的工作或情緒垃圾，長期下來能量被榨乾卻沒換到等值回報。",
    howToAvoid: "先保護睡眠、體力與現金流三大底盤；學會挑對平台和靠山借力，不要什麼事都一個人硬扛。",
  },
  身弱: {
    severity: "高警戒",
    title: "日主身弱：切忌孤軍硬扛與高槓桿冒險",
    whatGoesWrong: "你的精力與風險承受上限相對有限，一旦同時面對多項高壓任務、借錢投資或陷入情緒勒索關係，很容易迅速耗竭甚至引發健康與財務連鎖反應。",
    howToAvoid: "把「選對團隊、找對貴人、建立穩定現金流」排在第一位；任何高槓桿或需要長期透支體力的機會直接說不。",
  },
  從格傾向: {
    severity: "高警戒",
    title: "從格氣勢純：大起大落明顯，最怕逆勢硬拗",
    whatGoesWrong: "這類命局走順勢運時爆發力極強，但一旦走到違逆原局氣勢的忌神運歲，反差與衝擊也比一般盤劇烈許多，絕不能拿順風期的標準在逆風期繼續加碼。",
    howToAvoid: "順風期務必把獲利轉成低風險的長期資產存下來，遇到忌神大運或流年立刻轉入防禦縮表模式。",
  },
};

export function buildBaziDirectRiskBrief(bazi: BaziResult): DirectRiskBrief {
  const { dayMaster, branchInteractions, mangPaiWork, patternAudit, daYun, annualTransit } = bazi;
  const seed =
    dayMaster.gan.charCodeAt(0) +
    dayMaster.strengthScore +
    (bazi.pillars[0]?.zhi.charCodeAt(0) ?? 0);

  const items: DirectRiskItem[] = [];

  // 1. Primary JiShen Element Concrete Trap
  const primaryJi = dayMaster.jiShen[0];
  if (primaryJi) {
    const traps = JISHEN_ELEMENT_TRAPS[primaryJi];
    const picked = traps[Math.abs(seed) % traps.length];
    const extraJi = dayMaster.jiShen.slice(1).join("、");
    items.push({
      id: `ji-${primaryJi}`,
      severity: "高警戒",
      badge: `原局忌神・${primaryJi}${extraJi ? `（次忌${extraJi}）` : ""}`,
      title: `忌神【${primaryJi}】實戰地雷：這些情境最容易失分破財`,
      whatGoesWrong: picked.whatGoesWrong,
      howToAvoid: picked.howToAvoid,
    });
  }

  // 2. Day Master Strength Extreme Risk
  const strRisk = STRENGTH_RISK_MAP[dayMaster.strengthLabel];
  if (strRisk) {
    items.push({
      id: "strength-risk",
      severity: strRisk.severity,
      badge: `${dayMaster.strengthLabel}（${dayMaster.strengthScore}分）`,
      title: strRisk.title,
      whatGoesWrong: strRisk.whatGoesWrong,
      howToAvoid: strRisk.howToAvoid,
    });
  }

  // 3. Branch Clashes / Harms / Punishments (刑沖穿害) & MangPai Chuan Alerts
  const tensionHits = (branchInteractions ?? []).filter((s) =>
    /沖|刑|害|穿|破/.test(s)
  );
  const chuanAlerts = mangPaiWork?.chuanAlerts ?? [];
  if (tensionHits.length > 0 || chuanAlerts.length > 0) {
    const listed = [...tensionHits, ...chuanAlerts].slice(0, 3).join("；");
    const hasSpouseClash = /日|夫妻|配偶/.test(listed);
    const hasCareerClash = /月|提綱|事業/.test(listed);
    const areaHint = hasSpouseClash
      ? "牽動到日支（親密關係與內心安穩度），感情與合作裡特別容易因生活習慣或突發變動起正面摩擦。"
      : hasCareerClash
      ? "牽動到月令提綱（職場環境與同儕互動），工作上較常遇到組織異動、制度變換或人際立場衝突。"
      : "代表原局地支存在內部拉扯，遇到相同地支被流年引動時，變動與突發狀況會明顯變多。";
    items.push({
      id: "branch-tension",
      severity: tensionHits.length >= 2 || chuanAlerts.length > 0 ? "高警戒" : "須留意",
      badge: `原局刑沖穿害（${tensionHits.length + chuanAlerts.length} 處）`,
      title: `地支張力檢出：${listed}`,
      whatGoesWrong: `${areaHint} 如果平常沒有預留彈性，出狀況時很容易在情緒激動下做出倉促切割或賠本決定。`,
      howToAvoid: "把變動當成常態來設計生活：重要關係與工作約定留好書面共識，遇沖刑流年主動安排微調（換環境、調整分工）來化解被動衝擊。",
    });
  } else if (patternAudit && patternAudit.grade !== "清純成格") {
    items.push({
      id: "pattern-flaw",
      severity: "須留意",
      badge: `格局檢核・${patternAudit.grade}`,
      title: `格局非純粹順局，須靠相神【${patternAudit.xiangShen}】補位`,
      whatGoesWrong: `你的「${patternAudit.patternName}」帶有雜氣或牽制，代表實力無法只靠單一優勢一路暢通，若忽略短板很容易在關鍵升遷或大額合作時功虧一簣。`,
      howToAvoid: `刻意補足【${patternAudit.xiangShen}】所代表的紀律、制度或協作能力，遇到關鍵選擇多做一次二次覆核。`,
    });
  }

  // 4. DaYun / Annual JiShen Timing Warning
  const jiDaYunList = daYun.filter((d) => d.favorability === "忌神");
  if (jiDaYunList.length > 0 || annualTransit?.favorability === "忌神考驗") {
    const jiRanges = jiDaYunList
      .slice(0, 3)
      .map((d) => `${d.ganZhi}（${d.startAge}–${d.endAge}歲）`)
      .join("、");
    const isNowJi = annualTransit?.favorability === "忌神考驗";
    items.push({
      id: "timing-ji-alert",
      severity: isNowJi ? "高警戒" : "須留意",
      badge: isNowJi ? `今年流年忌神警戒` : `大運逆風期預警`,
      title: isNowJi
        ? `${annualTransit?.year}年（${annualTransit?.ganZhi}）屬忌神考驗年，今年先求穩不求快`
        : `八步大運中有 ${jiDaYunList.length} 步忌神逆風期，逆風年份切忌豪賭`,
      whatGoesWrong: isNowJi
        ? `今年流年五行直接踩到原局忌神區，外在阻力、溝通誤會與額外開銷會比平時多，若硬要照過去順風期的節奏加槓桿或大幅擴張，極易傷筋動骨。`
        : `未來行經 ${jiRanges} 等忌神大運時，大環境助力會明顯收縮；最怕在這些區間聽信高報酬誘惑、替人作保或情緒化裸辭。`,
      howToAvoid:
        "忌神運歲嚴守三條鐵律：現金水位拉高、新合作只做小額試單、把多餘時間拿來考證照／練內功／顧健康，等喜用運一到就能直接收割。",
    });
  }

  return {
    opening: BAZI_OPENING_VARIANTS[Math.abs(seed) % BAZI_OPENING_VARIANTS.length],
    items: items.slice(0, 4),
  };
}

// =============================================================================
// 2. ZIWEI DOUSHU DIRECT RISK & CAUTION BANK (PER-PALACE BLUNT AUDIT)
// =============================================================================

const ZIWEI_HUAJI_BY_PALACE: Record<string, { whatGoesWrong: string; howToAvoid: string }> = {
  命宮: {
    whatGoesWrong: "生年化忌坐命，代表你天生對自己要求極嚴、容易鑽牛角尖或覺得「什麼都要靠自己硬撐才安心」，外人看你已經做得很好，你自己心裡卻常在內耗焦慮。",
    howToAvoid: "把「做到 85 分就先交卷」練成習慣，定期找信任的對象聊聊心事，別把所有責任與委屈都往自己身上攬。",
  },
  兄弟宮: {
    whatGoesWrong: "兄弟宮見化忌，平輩親友、手足或核心工作夥伴間容易出現觀念落差、金錢往來扯不清，或是你默默付出很多卻沒得到對等體諒。",
    howToAvoid: "跟親友或熟人合作一律先談好權責與帳目，少做無條件借貸或口頭擔保，保持「親兄弟明算帳」反而能保住感情。",
  },
  夫妻宮: {
    whatGoesWrong: "夫妻宮逢化忌，感情裡最容易出現「越在乎越緊繃、冷戰猜心、或反覆吸引同類型讓你操心的對象」；晚婚或磨合期拉長是非常常見的真實寫照。",
    howToAvoid: "挑伴侶看「情緒穩定與溝通意願」勝過一時心動；衝突發生時當下講具體需求，絕不冷戰或拿舊帳反覆翻查。",
  },
  子女宮: {
    whatGoesWrong: "子女宮見化忌，在合夥投資、帶團隊下屬、或親子教育上特別容易操碎心，也容易因為替晚輩或合夥人收尾而耗費大量精力與金錢。",
    howToAvoid: "合夥創業務必把股權與退場條款寫死；對下屬與晚輩給清晰界線而非無限兜底，才不會越幫越累。",
  },
  財帛宮: {
    whatGoesWrong: "財帛宮坐化忌，最直接的痛點是「錢來得辛苦、留不住，或總在存到一筆錢時冒出計畫外大開銷」，也特別容易因衝動投資或錯估現金流而卡關。",
    howToAvoid: "把薪資與營收先自動切出三成進獨立定存／低波動帳戶，嚴禁借錢投資、高槓桿操作與替人作保。",
  },
  疾厄宮: {
    whatGoesWrong: "疾厄宮逢化忌，代表身體是最誠實的壓力警報器——情緒一緊繃或長期熬夜，很快就會反映在睡眠、腸胃、過敏或慢性疲勞上，拖著不管容易變老毛病。",
    howToAvoid: "每年固定做完整健檢，把作息、飲食與紓壓運動排進日常剛性行程，身體一有小訊號就立刻處理，別硬撐。",
  },
  遷移宮: {
    whatGoesWrong: "遷移宮見化忌（直沖命宮），出門在外、換新環境、出差或面對陌生人脈時容易遇到突發波折、小人誤解或水土不服，第一印象也較容易被誤判。",
    howToAvoid: "遠行、簽署外地合約或轉換跑道前多準備一套備案；在外少逞口舌之快，用穩定專業的作品替自己說話。",
  },
  交友宮: {
    whatGoesWrong: "交友宮（僕役宮）坐化忌，最容易「真心換絕情」——交朋友太講義氣沒設防，結果被不靠譜的人拖累口碑、借錢不還，或在團隊裡遇上推諉扯後腿的人。",
    howToAvoid: "社交圈要定期做減法，分清楚「能一起吃飯聊天的朋友」和「能託付金錢機密的夥伴」，金錢與核心機密絕不輕易交付。",
  },
  官祿宮: {
    whatGoesWrong: "官祿宮逢化忌，職場與事業常有「事倍功半、專案反覆修改、或一頭栽進工作停不下來卻覺得回報不成正比」的沉重感，也較易與主管或制度理念不合。",
    howToAvoid: "少做沒有產出證明的隱形加班，學會向上管理與留書面紀錄；若在同一體制內長期內耗，果斷靠專業技能建立外部議價權。",
  },
  田宅宮: {
    whatGoesWrong: "田宅宮見化忌，代表對房產、居住品質、原生家庭或資產底倉特別容易焦慮操心，買賣租屋或裝修過程也容易遇到細節糾紛或預算超支。",
    howToAvoid: "買房、租約或大型居家修繕務必逐條驗屋與查產權，切忌為了面子硬背超出負擔的房貸，先守住家庭現金安全墊。",
  },
  福德宮: {
    whatGoesWrong: "福德宮坐化忌（直沖財帛宮），精神上最容易停不下來胡思亂想、很難真正徹底放鬆，甚至因為壓力大而出現報復性消費或情緒性投資，間接傷到財庫。",
    howToAvoid: "每天留 20 分鐘不滑手機的純放空時間，情緒低落或焦躁的那一天禁止打開購物與看盤軟體。",
  },
  父母宮: {
    whatGoesWrong: "父母宮逢化忌，與長輩、主管或官方制度之間容易溝通不順、期待落差大，文件證照、稅務合約與法規細節也最容易出錯漏。",
    howToAvoid: "面對長輩與上司保持尊重但守住個人邊界；舉凡簽約、報稅、證照申請務必提早處理並雙重核對條文。",
  },
};

const MALEFIC_BLUNT_MAP: Record<
  string,
  readonly { whatGoesWrong: string; howToAvoid: string }[]
> = {
  擎羊: [
    {
      whatGoesWrong: "擎羊進駐帶來強烈的尖銳感與衝勁，在這個領域最容易「話講太衝、行動太猛、硬碰硬留下裂痕」，有時明明想快點解決，卻反而惹出新麻煩。",
      howToAvoid: "遇衝突先停十秒再開口，把這股狠勁拿去攻堅高難度任務，而不是拿來跟身邊的人硬槓。",
    },
    {
      whatGoesWrong: "擎羊主明刀明槍的摩擦與突發意外，處理此宮事務時切忌圖快抄捷徑，否則容易因為一時心急而留下後遺症或損耗關係。",
      howToAvoid: "凡事照標準步驟核對，動口前先想後果，該用制度解決的事別用脾氣解決。",
    },
  ],
  陀羅: [
    {
      whatGoesWrong: "陀羅最磨人的是「拖延、反覆猶豫與該斷不斷」——在這個宮位裡容易在同一個爛問題上原地打轉很久，把時間和好心情慢慢耗光。",
      howToAvoid: "替每個卡關問題設一個明確截止日，時間到了就果斷做決定或止損，別再無限期拖著內耗。",
    },
    {
      whatGoesWrong: "陀羅代表暗中的阻滯與糾結，事情往往看似快成了卻又多出一堆瑣碎返工，讓人越做越煩躁。",
      howToAvoid: "提早預留兩成緩衝時間，遇到反覆出錯的環節直接找源頭拆掉重做，比一直打補丁省力。",
    },
  ],
  火星: [
    {
      whatGoesWrong: "火星落在這裡容易點燃「一時上頭就掀桌、衝動答應或三分鐘熱度」的急火，好不容易累積的進度可能因為一場情緒爆發而前功盡棄。",
      howToAvoid: "感覺火氣上來或過度興奮時，立刻離開現場喝口水冷靜，等一小時後再回頭確認要不要執行。",
    },
    {
      whatGoesWrong: "火星帶來突發性波動與高壓趕工節奏，在此領域最怕沒做預案就倉促上陣，容易手忙腳亂出紕漏。",
      howToAvoid: "把火星當成開局衝刺的燃料，但關鍵決策一定要配一張冷靜的檢核清單當煞車。",
    },
  ],
  鈴星: [
    {
      whatGoesWrong: "鈴星是悶燒型的壓力，表面上你看起來很冷靜，心裡卻容易暗暗記帳、越想越委屈，最後累積成突如其來的冷戰或決裂。",
      howToAvoid: "不舒服的地方趁事情還小的時候就溫和講開，別把委屈囤到臨界點才一次攤牌。",
    },
    {
      whatGoesWrong: "鈴星容易放大細微的猜疑與精神緊繃，在這個宮位常因為過度敏感而自己嚇自己，讓原本單純的事變複雜。",
      howToAvoid: "凡事以事實和具體證據為準，少做沒根據的腦補推演，有疑問直接當面核對最省心。",
    },
  ],
  地空: [
    {
      whatGoesWrong: "地空進駐代表「預期與現實容易出現落差、計畫趕不上變化」，在這個領域如果只靠想當然耳的樂觀估計或重倉押注，很容易一場空。",
      howToAvoid: "做預算和規劃時把預期打七折、留足安全邊際；把地空的跳脫思維用在創意發想，別用在賭注上。",
    },
    {
      whatGoesWrong: "地空容易讓人做到一半突然失去興趣或感覺「做了半天抓不住重點」，導致前期心血白費。",
      howToAvoid: "每完成一個階段就立刻存檔、留成果或落袋為安，不要把所有籌碼壓在遙遠的最終回報上。",
    },
  ],
  地劫: [
    {
      whatGoesWrong: "地劫是最直接的「突發破耗與半路殺出程咬金」，在此宮位特別容易出現臨時大開銷、合作突然生變或看好的利益臨時縮水。",
      howToAvoid: "嚴禁把雞蛋放在同一個籃子裡，重要資產與專案一律分散風險並預備 Plan B。",
    },
    {
      whatGoesWrong: "地劫帶來不按牌理出牌的起伏，越想抓得死緊越容易落空，尤其忌諱跟風追高或替不熟的人墊款。",
      howToAvoid: "只投入輸得起的試錯成本，現金流與核心底線守緊，突發變動就傷不到你的根本。",
    },
  ],
};

const SIX_MALEFICS = ["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"] as const;

function cleanPalaceName(name: string): string {
  return name.endsWith("宮") ? name : `${name}宮`;
}

export function buildZiWeiDirectRiskBrief(
  ziwei: ZiWeiResult,
  activePalace: ZiWeiPalaceView
): DirectRiskBrief {
  const palaceKey = cleanPalaceName(activePalace.name);
  const seed = activePalace.index * 5 + activePalace.heavenlyStem.charCodeAt(0);
  const items: DirectRiskItem[] = [];

  // 1. Check Native Hua-Ji in this palace
  const nativeJiStars = [
    ...activePalace.majorStars,
    ...activePalace.minorStars,
  ].filter((s) => s.mutagen === "忌");

  const oppIdx = activePalace.sanFangIndices[1];
  const oppPalace = oppIdx !== undefined ? ziwei.palaces[oppIdx] : undefined;
  const oppJiStars = oppPalace
    ? [...oppPalace.majorStars, ...oppPalace.minorStars].filter((s) => s.mutagen === "忌")
    : [];

  const palaceJiGuide = ZIWEI_HUAJI_BY_PALACE[palaceKey] ?? ZIWEI_HUAJI_BY_PALACE["命宮"];

  if (nativeJiStars.length > 0) {
    const names = nativeJiStars.map((s) => `${s.name}化忌`).join("、");
    items.push({
      id: `zw-native-ji-${palaceKey}`,
      severity: "高警戒",
      badge: `本宮坐生年化忌`,
      title: `${palaceKey}見【${names}】：此宮是你最容易執著內耗或失分的硬傷`,
      whatGoesWrong: palaceJiGuide.whatGoesWrong,
      howToAvoid: palaceJiGuide.howToAvoid,
    });
  } else if (oppJiStars.length > 0 && oppPalace) {
    const names = oppJiStars.map((s) => `${s.name}化忌`).join("、");
    const oppName = cleanPalaceName(oppPalace.name);
    items.push({
      id: `zw-opp-ji-${palaceKey}`,
      severity: "高警戒",
      badge: `對宮沖忌警戒`,
      title: `對宮${oppName}【${names}】直沖${palaceKey}：外在變動會直接震盪本宮`,
      whatGoesWrong: `雖然化忌不在${palaceKey}內部，但對宮沖照的力量同樣尖銳——常表現為突發外部事件、合作方出狀況或環境劇變，直接打亂你在${palaceKey}的原有步調。`,
      howToAvoid: `${palaceJiGuide.howToAvoid} 遇到流年踏入${palaceKey}或${oppName}時，更要提早備妥防禦預案。`,
    });
  }

  // 2. Check Six Malefics (六煞) inside this palace
  const nativeMalefics = [
    ...activePalace.minorStars.map((s) => s.name),
    ...activePalace.adjectiveStars,
  ].filter((n): n is (typeof SIX_MALEFICS)[number] =>
    (SIX_MALEFICS as readonly string[]).includes(n)
  );
  const uniqueMalefics = Array.from(new Set(nativeMalefics));

  if (uniqueMalefics.length > 0) {
    const primaryMal = uniqueMalefics[0];
    const variants = MALEFIC_BLUNT_MAP[primaryMal];
    const picked = variants[Math.abs(seed) % variants.length];
    const others = uniqueMalefics.slice(1).join("、");
    items.push({
      id: `zw-mal-${primaryMal}-${palaceKey}`,
      severity: uniqueMalefics.length >= 2 ? "高警戒" : "須留意",
      badge: `本宮帶煞星（${uniqueMalefics.join("・")}）`,
      title:
        uniqueMalefics.length >= 2
          ? `${palaceKey}同見【${uniqueMalefics.join("、")}】：波折與摩擦明顯放大`
          : `${palaceKey}見【${primaryMal}】：容易在關鍵細節上踩雷`,
      whatGoesWrong:
        others
          ? `${picked.whatGoesWrong} 再疊加「${others}」同宮干擾，這塊領域切忌心存僥倖，任何疏忽都很容易被放大檢視。`
          : picked.whatGoesWrong,
      howToAvoid: picked.howToAvoid,
    });
  }

  // 3. Check Low-Brightness (落陷 / 不) Major Stars
  const fallenMajors = activePalace.majorStars.filter(
    (s) => !s.borrowed && (s.brightness === "陷" || s.brightness === "不")
  );
  if (fallenMajors.length > 0) {
    const names = fallenMajors.map((s) => `${s.name}（${s.brightness}）`).join("、");
    items.push({
      id: `zw-fallen-${palaceKey}`,
      severity: "須留意",
      badge: "主星落陷・電力偏弱",
      title: `主星【${names}】亮度偏低：別期待靠運氣輕鬆躺贏`,
      whatGoesWrong: `主星在${palaceKey}處於能量吃緊的位置，同樣一件事往往得比別人多花一兩倍溝通與打底功夫才會見效，前期特別容易產生挫折感或覺得不被看見。`,
      howToAvoid: "把期待值設在「靠系統與長期累積勝出」，主動善用同宮或三方吉星的專業助力，不要孤軍硬拚短期爆發。",
    });
  }

  // 4. Empty Palace (借星) Vulnerability
  if (activePalace.isEmptyPalace) {
    items.push({
      id: `zw-empty-${palaceKey}`,
      severity: "須留意",
      badge: "空宮借星・易受環境牽動",
      title: `${palaceKey}本身無主星（借對宮）：最怕立場搖擺、跟著環境走偏`,
      whatGoesWrong: `空宮可塑性高，但反面硬傷是「缺少固定內建主軸」——遇到好環境與好夥伴就順風起飛，遇到消耗型環境或錯誤建議時也很容易跟著迷失方向。`,
      howToAvoid: `在${palaceKey}相關事務上，先替自己寫下三條不可妥協的底線，慎選合作圈層與長期環境，比盲目努力更關鍵。`,
    });
  }

  // 5. Honest Fallback when a palace has zero 化忌, zero 六煞, zero 落陷, not empty
  if (items.length === 0) {
    const cleanChecks = [
      {
        title: `${palaceKey}無明顯煞忌硬傷，但要防「太順而掉以輕心」`,
        whatGoesWrong: `本宮沒有生年化忌與六煞直接搗亂，底盤相對乾淨；唯一要防的是因為平常運作太順手，在細節風控上鬆懈，或忽略流年煞忌過境時的短期波動。`,
        howToAvoid: "趁本宮平穩時建立好標準流程與資產／關係護城河，大限或流年煞星走進來時就能輕鬆過關。",
      },
      {
        title: `${palaceKey}結構平穩，真正要注意的是三方四正的連動壓力`,
        whatGoesWrong: `本宮本身沒有大雷區，但紫微講究「三方四正連動」——即使本宮安穩，若對宮或三合宮位在某個流年遇到化忌沖動，這裡仍會間接受到波及。`,
        howToAvoid: "點擊上方三方四正標籤逐一檢查對宮與三合宮位的風險點，提早把連動破口補起來。",
      },
    ];
    const picked = cleanChecks[Math.abs(seed) % cleanChecks.length];
    items.push({
      id: `zw-clean-${palaceKey}`,
      severity: "須留意",
      badge: "原局平穩・防患未然",
      title: picked.title,
      whatGoesWrong: picked.whatGoesWrong,
      howToAvoid: picked.howToAvoid,
    });
  }

  const openings = [
    `以下直接點出${palaceKey}最容易踩到的坑與具體防雷做法，不說客套話：`,
    `看${palaceKey}不能只看吉星好話，這幾個實戰風險點一定要先心裡有數：`,
    `針對${palaceKey}的星曜結構，整理出最須提防的失分點與避雷底線：`,
  ];

  return {
    opening: openings[Math.abs(seed) % openings.length],
    items: items.slice(0, 3),
  };
}
