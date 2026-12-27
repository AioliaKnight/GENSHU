/**
 * 當代八字實戰專庫：梁湘潤《流年法典／子平教材》× 段建業《盲派賓主與開庫體系》
 * -----------------------------------------------------------------------------
 * 聚焦現代實務論命：歲運細批關鍵指標（祿馬倒沖、歲運併臨、十年大運交脫）、
 * 盲派賓主定位、賊捕結構、四墓庫開庫 vs 壞庫、以及十神現代職場與合夥心理動力。
 */

export interface BaziModernPracticeCanon {
  id: string;
  sourceBook: "梁氏《流年法典》" | "梁氏《子平教材》" | "段氏《盲派賓主開庫》";
  category: "歲運細批" | "賓主開庫" | "現代十神心理";
  title: string;
  keywords: string[];
  corePrinciple: string;
  modernCareerAndWealth: string;
  actionDirective: string;
}

export const BAZI_LIANG_MANGPAI_MODERN_20_DB: BaziModernPracticeCanon[] = [
  {
    id: "lm-01",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "歲運併臨・雙重倍數變動",
    keywords: ["歲運併臨", "伏吟", "大運", "流年", "轉折"],
    corePrinciple: "大運干支與流年干支完全相同，原局對應宮位與十神訊號會被同步放大，好壞皆容易走極端。",
    modernCareerAndWealth: "這一年往往出現職位重組、跨縣市搬遷、合約續簽或大型資產調整，屬十年週期裡的分水嶺。",
    actionDirective: "重大決策提前三個月預留緩衝現金與備案，凡屬高槓桿押注皆採分批進場以分散單點風險。",
  },
  {
    id: "lm-02",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "祿馬倒沖・動中求財的跳躍年",
    keywords: ["祿", "驛馬", "倒沖", "變動", "外地"],
    corePrinciple: "流年地支沖動原局祿神或驛馬，原本靜止的職權與現金流被迫移動，愈安於現狀反而愈容易生出摩擦。",
    modernCareerAndWealth: "適合主動爭取外派、跨區業務、遠距專案或轉換跑道，變動本身會帶出新的報酬結構。",
    actionDirective: "順勢啟動原本觀望的提案或出差談判，把交通與環境切換轉化為資源重新定價的契機。",
  },
  {
    id: "lm-03",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "大運交脫前後一年・氣場換檔期",
    keywords: ["交運", "脫運", "換運", "大運", "過渡"],
    corePrinciple: "十年大運交接前後各一年，舊運慣性尚未完全消退、新運規則已開始運作，常出現目標感重新洗牌。",
    modernCareerAndWealth: "舊團隊、舊商業模式在交脫期容易顯現瓶頸，同時會冒出全新的合作邀約或跨界機會。",
    actionDirective: "這兩年以盤點體質、清理低效承諾為主，先小規模試水溫，待新運站穩再大舉投入資本。",
  },
  {
    id: "lm-04",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "天剋地沖流年・結構重整與汰舊",
    keywords: ["天剋地沖", "反吟", "沖剋", "重組", "風險"],
    corePrinciple: "流年與原局年柱、日柱或大運形成天干相剋且地支相沖，代表既有的分工與界線需要重新訂立。",
    modernCareerAndWealth: "職場可能遇到主管異動、客戶洗牌或條款重議；及早主動調整的人，往往能在震盪後拿到更乾淨的位置。",
    actionDirective: "定期體檢合約條文、財務備用金與健康作息，避免在情緒高張時做不可逆的口頭承諾。",
  },
  {
    id: "lm-05",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "傷官見官流年・權責界線與口碑考驗",
    keywords: ["傷官", "正官", "口舌", "法規", "制度"],
    corePrinciple: "流年引發傷官與正官正面交鋒，個人創意與既有體制規則產生摩擦，特別容易在公開場合引發評價波動。",
    modernCareerAndWealth: "創作者與專業主管容易因直率發言、流程跳級或法遵疏漏而惹出行政阻力。",
    actionDirective: "對外溝通與提案補齊書面佐證，先用財星（商業價值與共贏數字）當橋樑，再提出改革意見。",
  },
  {
    id: "lm-06",
    sourceBook: "梁氏《子平教材》",
    category: "歲運細批",
    title: "財星壞印流年・短期現金與長期專業的拉鋸",
    keywords: ["正財", "偏財", "正印", "偏印", "取捨"],
    corePrinciple: "財星過旺直接剋制印星，代表眼前業績壓力或物質開支擠壓了進修、品牌信譽與身心修復空間。",
    modernCareerAndWealth: "常見為了衝刺短期營收而犧牲產品品質、合約保障或家庭陪伴，長期反而折損議價力。",
    actionDirective: "刻意保留每週固定學習與審核時間，先守住核心口碑與合規底線，再評估額外副業收益。",
  },
  {
    id: "lm-07",
    sourceBook: "梁氏《子平教材》",
    category: "歲運細批",
    title: "比劫奪財流年・合夥分潤與現金防守",
    keywords: ["比肩", "劫財", "合夥", "分潤", "現金流"],
    corePrinciple: "歲運比劫重疊且原局缺食傷轉化，容易出現同業價格戰、親友借貸或團隊分潤不均的破耗。",
    modernCareerAndWealth: "適合把預算轉成設備升級、研發投入或自我技能認證，減少閒置現金暴露在人情請託下。",
    actionDirective: "所有合夥與代墊款一律白紙黑字明訂停損與退出機制，並透過食傷（內容與技術差異化）拉開競爭距。",
  },
  {
    id: "lm-08",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "賓主定位法則・日時為主、年月為賓",
    keywords: ["賓主", "日柱", "時柱", "年柱", "月柱"],
    corePrinciple: "盲派將日柱與時柱視為『主位』（自己能握住的成果與工具），年柱與月柱視為『賓位』（外界市場、平台與他人資源）。",
    modernCareerAndWealth: "主位合住賓位財官，代表善於借大型平台或外部資本成就個人事業；若財官在賓位卻無主位聯繫，則多屬替他人作嫁。",
    actionDirective: "優先建立屬於自己的作品集、客戶名單與核心技術（強化主位），再與外部大平台談分潤合作。",
  },
  {
    id: "lm-09",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "辰戌丑未四墓庫・逢沖開庫得大財",
    keywords: ["墓庫", "辰", "戌", "丑", "未", "開庫"],
    corePrinciple: "四墓庫封存著龐大資源與潛能；原局藏庫不動時力量內斂，待歲運以恰當的相沖或相刑打開庫門，資源才真正釋放。",
    modernCareerAndWealth: "開財庫常對應房地產成交、股權變現、長期專案結案或一次性的大額回款。",
    actionDirective: "庫未開前專心累積籌碼與信用，逢開庫流年果斷完成定價、簽約與收款流程，切忌猶豫錯失窗口。",
  },
  {
    id: "lm-10",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "開庫與壞庫之辨・力量懸殊須防透支",
    keywords: ["壞庫", "墓庫", "刑沖", "過旺", "風險"],
    corePrinciple: "開庫講求『鑰匙合度』；若外部沖剋力量過猛導致庫中根氣全毀，反而成為『壞庫』，代表資產折損或根基動搖。",
    modernCareerAndWealth: "在市場劇烈震盪年若過度擴張信用、同時押注多項高風險標的，容易把原本穩健的儲備一次耗空。",
    actionDirective: "檢視開庫年份是否同時伴隨忌神疊加；凡屬高風險變現期，先把核心資產鎖入穩健部位再談進攻。",
  },
  {
    id: "lm-11",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "賊捕結構・問題愈大、解決後的回報愈高",
    keywords: ["賊捕", "七殺", "食神", "制殺", "破局"],
    corePrinciple: "原局出現明確的壓力源（如七殺、劫財），同時具備精準的制約工具（如食神、印星）將其收服，盲派稱為『賊捕有功』。",
    modernCareerAndWealth: "此類結構極適合切入危機處理、企業轉型、法務談判或高難度專案交付，越棘手的場子越能彰顯身價。",
    actionDirective: "鎖定市場上別人嫌麻煩、門檻高的痛點建立標準解方，直接把複雜度轉化成高溢價服務。",
  },
  {
    id: "lm-12",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "體用分工・以印祿食傷為體、以財官為用",
    keywords: ["體用", "印星", "祿神", "食傷", "效率"],
    corePrinciple: "『體』是自己的身體、專業與工具，『用』是外界的財富與名位；高效率命局講求體不受傷而能穩準取用。",
    modernCareerAndWealth: "若為了追逐財官而讓印祿受剋，代表用健康與睡眠換取短期數字；長久之計在於讓專業工具自動複利。",
    actionDirective: "設計可複製的系統、模板或團隊流程，讓個人時間不再與收入呈一對一硬綁定。",
  },
  {
    id: "lm-13",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "合留與合走・關鍵夥伴的去留訊號",
    keywords: ["六合", "三合", "合留", "合走", "合夥"],
    corePrinciple: "主位合賓位為『合留』，能把外部客戶與資金留在手中；賓位反過來把主位用神合去，則容易出現人才或資源外流。",
    modernCareerAndWealth: "在商業合作中，股權設計、智財歸屬與核心客戶關係必須牢牢掛在主體名下。",
    actionDirective: "合作初期就釐清品牌歸屬與合約鎖定期，確保雙贏關係具備制度化黏著度。",
  },
  {
    id: "lm-14",
    sourceBook: "梁氏《子平教材》",
    category: "現代十神心理",
    title: "正官與七殺的現代領導光譜",
    keywords: ["正官", "七殺", "管理", "領導", "壓力"],
    corePrinciple: "正官重視制度、可預期性與長線信譽；七殺擅長在混亂與高壓中果斷拍板、快速開疆闢土。",
    modernCareerAndWealth: "正官型適合治理成熟組織與大型系統；七殺型適合從零到一的創業衝刺、專案救火與策略轉型。",
    actionDirective: "依據當前階段選對角色定位：穩定擴張期用正官建章立制，破局開荒期用七殺速戰速決。",
  },
  {
    id: "lm-15",
    sourceBook: "梁氏《子平教材》",
    category: "現代十神心理",
    title: "食神與傷官的現代創作變現路徑",
    keywords: ["食神", "傷官", "創作", "產品", "變現"],
    corePrinciple: "食神偏向溫潤打磨、體驗導向與口碑複利；傷官偏向銳利破框、議題引爆與高辨識度表達。",
    modernCareerAndWealth: "食神適合深耕顧問、設計美學與高黏著訂閱服務；傷官適合產品創新、自媒體發聲與市場顛覆。",
    actionDirective: "讓才華對接明確的付費場景（食傷生財），把好點子封裝成客戶一眼就懂的標準化方案。",
  },
  {
    id: "lm-16",
    sourceBook: "梁氏《子平教材》",
    category: "現代十神心理",
    title: "正印與偏印的知識護城河差異",
    keywords: ["正印", "偏印", "學習", "研究", "直覺"],
    corePrinciple: "正印長於主流體系整合、教學傳承與穩健背書；偏印長於冷門跨界洞察、逆向思考與獨特方法論。",
    modernCareerAndWealth: "正印容易憑藉證照、學歷與權威信任勝出；偏印在研發、設計、策略與新興利基市場極具不可替代性。",
    actionDirective: "把腦中的抽象洞察寫成結構化筆記與案例展示，讓外界能具體看見你的專業深度。",
  },
  {
    id: "lm-17",
    sourceBook: "梁氏《子平教材》",
    category: "現代十神心理",
    title: "正財與偏財的風險報酬心理",
    keywords: ["正財", "偏財", "理財", "現金流", "資本"],
    corePrinciple: "正財偏好穩健現金流、精算成本與可累積資產；偏財偏好機會財、資源媒合與槓桿放大。",
    modernCareerAndWealth: "正財型宜以穩定本業與指數複利為底座；偏財型適合商務開發、資源撮合與波段策略，但更需紀律停利。",
    actionDirective: "將資金拆分為『生活護城河』與『機會探索池』兩個獨立帳戶，兼顧安全感與成長彈性。",
  },
  {
    id: "lm-18",
    sourceBook: "梁氏《子平教材》",
    category: "現代十神心理",
    title: "比肩與劫財的協作邊界與自主權",
    keywords: ["比肩", "劫財", "團隊", "自主", "競爭"],
    corePrinciple: "比肩追求對等合作、專業自主與各自負責；劫財擅長迅速凝聚人氣、帶動氣氛與搶占市場份額。",
    modernCareerAndWealth: "高比劫命格在扁平化團隊、獨立顧問或專案制合夥裡表現最好，最忌權責模糊的微管理。",
    actionDirective: "與夥伴共事時先劃清 KPI 與決策權限，把同儕競爭轉化為互相拉抬的良性基準。",
  },
  {
    id: "lm-19",
    sourceBook: "梁氏《流年法典》",
    category: "歲運細批",
    title: "紅鸞天喜與桃花合局・人脈與情感雙軌升溫",
    keywords: ["紅鸞", "天喜", "桃花", "人緣", "合作"],
    corePrinciple: "歲運引動桃花或六合夫妻宮，代表魅力值、社交曝光與貴人好感度同步上升，情感與業務皆易開花。",
    modernCareerAndWealth: "單身者易遇契合對象，創業者與業務人員則能藉此年大幅擴展高信任度的合作人脈。",
    actionDirective: "主動出席跨界聚會與公開分享，同時對承諾與界線保持清醒，把好人緣轉為長久信任。",
  },
  {
    id: "lm-20",
    sourceBook: "段氏《盲派賓主開庫》",
    category: "賓主開庫",
    title: "連體與連根・長線大局的續航關鍵",
    keywords: ["根氣", "通根", "續航", "長線", "格局"],
    corePrinciple: "天干虛透若無地支通根，成果來得快也散得快；干支連根且氣勢流通，才能承受高強度競爭並長期放大。",
    modernCareerAndWealth: "檢視個人核心技能是否有真實市場需求與固定客戶群作『地支之根』，決定事業能否穿越景氣循環。",
    actionDirective: "每季深耕三項可長期累積的底層資產（口碑、複購客戶、核心技術），讓每次爆發都能沉澱成穩固地基。",
  },
];

export function findBaziModernPracticeInsights(
  dayMasterStem: string,
  tenGods: string[] = [],
  branches: string[] = [],
  limit = 3
): BaziModernPracticeCanon[] {
  const tokens = [dayMasterStem, ...tenGods, ...branches].filter(Boolean);
  const scored = BAZI_LIANG_MANGPAI_MODERN_20_DB.map((item, idx) => {
    let score = 0;
    for (const kw of item.keywords) {
      if (tokens.some((t) => t.includes(kw) || kw.includes(t))) {
        score += 3;
      }
    }
    if (branches.some((b) => ["辰", "戌", "丑", "未"].includes(b)) && item.category === "賓主開庫") {
      score += 2;
    }
    // Deterministic slight tie-breaker by dayMasterStem
    const stemCode = dayMasterStem ? dayMasterStem.charCodeAt(0) : 0;
    const tie = ((stemCode + idx * 7) % 10) * 0.01;
    return { item, score: score + tie };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

/**
 * 八字五派獨立判詞池與古今時代語境庫（格局 × 調候 × 盲派 × 旺衰 × 神煞）
 * 對應 DATABASE_ROADMAP 中期目標：依 school 標示流派來源，並附 eraNote 古今語境對照。
 */
export type BaziSchoolId = "格局派" | "調候派" | "盲派" | "旺衰派" | "神煞派";

export interface BaziFiveSchoolVerdict {
  id: string;
  school: BaziSchoolId;
  sourceCanon: string;
  theme: string;
  keywords: string[];
  schoolVerdict: string;
  eraNote: string;
  actionTip: string;
}

export const BAZI_FIVE_SCHOOL_VERDICTS_15_DB: BaziFiveSchoolVerdict[] = [
  {
    id: "bz5s-01",
    school: "格局派",
    sourceCanon: "《子平真詮・論用神成敗》",
    theme: "月令提綱立格與相神護局",
    keywords: ["月令", "格局", "相神", "正官", "正印", "成格"],
    schoolVerdict: "月令當權之神決定人生主賽道，相神護衛得宜則格局清純，順勢專精即能站上領域前段班。",
    eraNote: "古法重「一格清純」以應單一仕途，現代則對應核心專業定位清晰、避免過早分散副業精力。",
    actionTip: "先鞏固月令所指向的主軸專長，把 70% 時間放在最能建立門檻的代表作上。",
  },
  {
    id: "bz5s-02",
    school: "格局派",
    sourceCanon: "《子平真詮・論傷官》",
    theme: "傷官佩印與傷官生財兩路",
    keywords: ["傷官", "佩印", "生財", "創意", "專業"],
    schoolVerdict: "傷官主才華鋒芒，佩印則以學養與制度約束靈感成名，生財則以產品化將創意轉為現金流。",
    eraNote: "古書忌「傷官見官」怕觸犯官場尊卑，現代知識經濟與創意產業反而獎勵敢破框、懂商業化的專家。",
    actionTip: "讓才華對接可驗證的客戶需求（生財）或專業認證背書（佩印），避免純靠口舌爭輸贏。",
  },
  {
    id: "bz5s-03",
    school: "格局派",
    sourceCanon: "《子平真詮・論七殺》",
    theme: "食神制殺與殺印相生",
    keywords: ["七殺", "食神制殺", "殺印相生", "魄力", "轉化"],
    schoolVerdict: "七殺代表高壓與外部挑戰，見食神則以技術與策略精準化解，見印星則化壓力為威望與決斷力。",
    eraNote: "現代對應高張力管理、危機處理、新創拓荒與高競爭市場談判，壓力適度轉化即為領導力。",
    actionTip: "接下高難度任務時，務必同步配置專業方法論（食神）與信任後盾（印星），切忌孤軍硬扛。",
  },
  {
    id: "bz5s-04",
    school: "調候派",
    sourceCanon: "《窮通寶鑑・冬月調候》",
    theme: "寒木寒水須丙火照暖",
    keywords: ["調候", "冬月", "亥子丑", "丙火", "暖局"],
    schoolVerdict: "生於亥子丑冬令氣寒水冷，盤面若得丙丁暖局照拂，內在視野與對外行動力才能真正舒展。",
    eraNote: "調候對應現代人的心理環境溫度：選對陽光開放的團隊文化、高正向回饋的工作場景格外關鍵。",
    actionTip: "多與樂觀務實的夥伴共事，並透過日照運動、穩定作息維持身心暖度與主動曝光。",
  },
  {
    id: "bz5s-05",
    school: "調候派",
    sourceCanon: "《窮通寶鑑・夏月調候》",
    theme: "炎夏燥土須壬癸潤澤",
    keywords: ["調候", "夏月", "巳午未", "壬水", "癸水", "潤局"],
    schoolVerdict: "生於巳午未火炎土燥之季，見壬癸水潤澤方能冷靜思考、蓄勢生發，避免因急躁過熱而耗損。",
    eraNote: "現代高強度衝刺產業常令人過度燃燒，夏月盤面尤其需要數據冷檢、冷靜期與定期休假降溫。",
    actionTip: "重大投資與簽約前強迫自己冷靜 24 小時，用數字清單平衡當下的熱情衝動。",
  },
  {
    id: "bz5s-06",
    school: "調候派",
    sourceCanon: "《窮通寶鑑・春秋平調》",
    theme: "春秋金木交衡與流通",
    keywords: ["調候", "春月", "秋月", "寅卯", "申酉", "流通"],
    schoolVerdict: "春木重疏土洩秀、秋金重火煉水淘，四季氣機各有所偏，補足最缺的那一環即可讓才華順暢變現。",
    eraNote: "對應個人能力組合的短板補強：有創意者補交付流程、有執行力者補品牌敘事，流通即產生溢價。",
    actionTip: "每季找出工作流程中最卡頓的一處瓶頸，透過工具或合作夥伴補足，讓整體效率倍增。",
  },
  {
    id: "bz5s-07",
    school: "盲派",
    sourceCanon: "《盲派做功與賓主體系》",
    theme: "制用結構與體用效率",
    keywords: ["盲派", "做功", "制用", "體用", "效率"],
    schoolVerdict: "盲派重「做功效率」：以主位工具（食傷、印、比劫）有效制伏或合入賓位財官，即為高回報結構。",
    eraNote: "對應現代商業的「槓桿率」：不比誰工時長，比的是誰能用系統、品牌與產品架構高效換取市場價值。",
    actionTip: "檢視目前最花時間的工作項目，把重複勞力轉為可複製模板或自動化流程。",
  },
  {
    id: "bz5s-08",
    school: "盲派",
    sourceCanon: "《盲派開庫與穿害法》",
    theme: "四墓庫開闔與資源收斂",
    keywords: ["盲派", "開庫", "墓庫", "辰戌丑未", "變現"],
    schoolVerdict: "盤中帶庫代表資源儲藏量可觀，逢合看歸屬、逢沖看啟用，開庫之年常迎來資產躍升或專案收成。",
    eraNote: "對應長期累積的專業作品庫、投資部位與客戶資料庫，平時低調沉澱、對準市場窗口一次變現。",
    actionTip: "建立可持續累積的資產庫與作品集，在關鍵流年果斷完成商業定價與收尾。",
  },
  {
    id: "bz5s-09",
    school: "盲派",
    sourceCanon: "《盲派象法取用》",
    theme: "日支夫妻宮與內在資源底座",
    keywords: ["盲派", "日支", "主位", "伴侶", "根基"],
    schoolVerdict: "日支緊貼日主，既是親密關係場域也是最直接的貼身資源庫，其合沖動態深刻影響日常穩定感。",
    eraNote: "古法單從婚姻好壞論日支，現代同時涵蓋居家環境、核心合夥人與個人日常能量補給站。",
    actionTip: "優先把生活環境與最親近的 1–2 位夥伴關係經營順暢，外在事業自然更有底氣。",
  },
  {
    id: "bz5s-10",
    school: "旺衰派",
    sourceCanon: "《滴天髓闡微・體用強弱》",
    theme: "身強任財官與順勢發揮",
    keywords: ["旺衰", "身強", "任財官", "食傷", "承載力"],
    schoolVerdict: "日主得令通根而氣勢飽滿，具備承接大專案與高目標的體力，宜透過食傷輸出與財官目標引導動能。",
    eraNote: "高能量體質在現代最怕缺乏清晰目標而散耗，主動設定具挑戰性的里程碑反而更能激發狀態。",
    actionTip: "大膽承接主導權與公開目標，同時透過團隊分工釋放過剩的控制欲。",
  },
  {
    id: "bz5s-11",
    school: "旺衰派",
    sourceCanon: "《神峰通考・病藥說》",
    theme: "身弱藉印比借勢與精準聚焦",
    keywords: ["旺衰", "身弱", "印星", "比劫", "借勢", "病藥"],
    schoolVerdict: "日主偏弱時忌多線耗散，善用印星（知識、背書、平台）與比劫（優質夥伴）借力，同樣能走出穩健大局。",
    eraNote: "現代協作經濟非常友善身弱盤：善用專業團隊、成熟平台與健康作息，就能以小博大。",
    actionTip: "把資源集中在單一高價值賽道，善用合作分工與工具槓桿，避免單打獨鬥透支體力。",
  },
  {
    id: "bz5s-12",
    school: "旺衰派",
    sourceCanon: "《滴天髓・從象與專旺》",
    theme: "順勢從格與專旺聚焦",
    keywords: ["從格", "專旺", "順勢", "聚焦", "趨勢"],
    schoolVerdict: "當全局五行氣勢高度集中一端時，順應強勢氣流發展遠勝逆向硬拉，專注單一領域最易出類拔萃。",
    eraNote: "對應現代「長板理論」與順應大時代浪潮：選對成長型產業並極致放大天賦長板，勝過補平所有短板。",
    actionTip: "順著自己最順手且市場需求正旺的趨勢加速，別花力氣去跟不適合自己的賽道較勁。",
  },
  {
    id: "bz5s-13",
    school: "神煞派",
    sourceCanon: "《三命通會・論諸神煞》",
    theme: "天乙貴人與文昌學堂輔助象",
    keywords: ["神煞", "天乙貴人", "文昌", "學堂", "貴人"],
    schoolVerdict: "天乙貴人主關鍵時刻得人點撥解圍，文昌學堂主語文表達、系統學習與考證研發之靈巧度。",
    eraNote: "神煞屬輔助象義，須配合四柱主結構共看；現代對應高信任人脈網絡與持續學習寫作力。",
    actionTip: "多主動記錄洞見、樂於分享專業，能讓貴人更容易看見你並開啟雙向互助。",
  },
  {
    id: "bz5s-14",
    school: "神煞派",
    sourceCanon: "《星平會海・驛馬桃花論》",
    theme: "驛馬奔騰與咸池桃花人緣",
    keywords: ["神煞", "驛馬", "桃花", "跨區", "魅力", "社群"],
    schoolVerdict: "驛馬代表移動力、外勤與跨區資源流動；桃花主審美感、親和力與公眾舞台之自然吸睛度。",
    eraNote: "古時交通不便把驛馬視為奔波、把桃花視為浮動；現代則是跨境業務、公關品牌與內容影響力的絕佳資產。",
    actionTip: "把桃花轉化為個人品牌美感與客戶好感度，把驛馬轉化為跨城市／跨國合作機會。",
  },
  {
    id: "bz5s-15",
    school: "神煞派",
    sourceCanon: "《三命通會・華蓋將星論》",
    theme: "華蓋清思與將星統御",
    keywords: ["神煞", "華蓋", "將星", "哲思", "領導", "美學"],
    schoolVerdict: "華蓋主獨立哲思、藝術品味與深度專注力；將星主臨場定力、專案統籌與團隊核心向心力。",
    eraNote: "古書曾說華蓋孤高，但在當代原創設計、研究研發、心理諮商與策略架構領域卻是稀缺深度天賦。",
    actionTip: "為自己保留固定深度思考與創作時間，並把獨到洞察轉化為團隊易懂的行動藍圖。",
  },
];

export function findBaziFiveSchoolVerdicts(
  school?: BaziSchoolId,
  keyword = "",
  limit = 5
): BaziFiveSchoolVerdict[] {
  const q = keyword.trim();
  return BAZI_FIVE_SCHOOL_VERDICTS_15_DB.filter((row) => {
    if (school && row.school !== school) return false;
    if (!q) return true;
    return (
      row.theme.includes(q) ||
      row.schoolVerdict.includes(q) ||
      row.eraNote.includes(q) ||
      row.keywords.some((k) => k.includes(q))
    );
  }).slice(0, limit);
}
