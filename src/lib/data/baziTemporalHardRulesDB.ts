/**
 * GENSHU · 玄樞 — BaziQA 時間組合硬例題與反事實降階規則庫（12 條）
 *
 * 基於 ChenJiangxi/BaziQA (arXiv:2602.12889, v2.3.0) 17 屆 555 題實證發現：
 * 1. 全模型 9.5% 零分「硬例題」高度集中於流年應期與多條件時間組合（原局 × 大運 × 流年）
 * 2. 多重衝突並列時若不區分主導優先級，模型極易被次要訊號干擾而誤判
 * 3. 出生時間跨口徑交界（hourPillarVaries）與長敘述偏誤須以反事實檢核主動降階信心
 *
 * Pure TypeScript data module (zero DOM / Next.js imports).
 */

export interface TemporalHardRule {
  ruleId: string;
  title: string;
  category: "時間組合" | "衝突覆寫" | "口徑邊界" | "反偏差校準";
  classicBasis: string;
  empiricalFinding: string;
  arbitrationRule: string;
  counterfactualCheck: string;
}

export const BAZI_TEMPORAL_HARD_RULES: TemporalHardRule[] = [
  {
    ruleId: "BQA-T01",
    title: "大運 × 流年 × 原局三層交會覆寫優先",
    category: "時間組合",
    classicBasis: "《滴天髓・歲運》：太歲乃眾煞之主，入命未必為凶，若與大運同引原局一宮則必應。",
    empiricalFinding: "BaziQA 2021–2025 全模型 0% 硬例題中，流年運勢占比最高（6/19 題），多屬三層干支交會引動。",
    arbitrationRule: "當大運與流年同時刑沖、會合原局同一柱或湊成三合／三刑成局時，定為 L3 主導覆寫（權重 92–96），優先於所有單柱零星互動。",
    counterfactualCheck: "若原局已有通關用神或大運本身屬喜用保護層，則事件傾向「劇烈轉型而非純損耗」，信心降半階。",
  },
  {
    ruleId: "BQA-T02",
    title: "歲運並臨依喜忌分流（忌單一論凶）",
    category: "時間組合",
    classicBasis: "《三命通會》：歲運並臨，不死自己死他人（僅限忌神無制；喜用臨門反主大發）。",
    empiricalFinding: "模型常將歲運並臨一律判為負面災厄，忽略喜用並臨反為突破窗口的實證案例。",
    arbitrationRule: "歲運並臨直接定為 L3 主導覆寫（權重 95），但必須依該柱干支是否落入四合喜用神做正向／防禦分流。",
    counterfactualCheck: "若該柱天干喜用、地支忌神（蓋頭截腳），事件呈現「表面風光、內在承壓」的混合態。",
  },
  {
    ruleId: "BQA-T03",
    title: "天克地沖月令／日柱壓過一般流年十神",
    category: "衝突覆寫",
    classicBasis: "《子平真詮・論行運》：沖提綱者必動根基，沖日支者必動家宅與伴侶。",
    empiricalFinding: "單看流年天干十神（如正財、正官）常與地支天克地沖方向相反，未排序時模型易選錯主軸。",
    arbitrationRule: "流年與月柱或日柱構成天克地沖時，權重定為 90（L3 主導覆寫），覆寫表層十神吉凶敘述。",
    counterfactualCheck: "若原局月日支先有六合絆住，沖力轉為「解合啟動」，表現為拖延已久的決策終於落地。",
  },
  {
    ruleId: "BQA-T04",
    title: "一字雙沖多柱連動防線",
    category: "衝突覆寫",
    classicBasis: "《淵海子平》：一沖二、二沖一，動盪倍於常沖，最忌多線並進。",
    empiricalFinding: "流年單一地支同時沖原局兩柱以上時，往往牽動跨領域連鎖變動（如事業與家庭同步調整）。",
    arbitrationRule: "流年支同時沖兩柱以上時，權重定為 86（L2 顯著變動升格），列為當年核心控管議題。",
    counterfactualCheck: "若被沖之兩柱皆為忌神且有喜用大運承接，則為「破舊立新」而非純粹危機。",
  },
  {
    ruleId: "BQA-T05",
    title: "通關合化解救降級規則（L3 → L1）",
    category: "衝突覆寫",
    classicBasis: "《滴天髓・通關》：兩神成象相戰，得一字通關則化殺為權、轉危為安。",
    empiricalFinding: "BaziQA SRP 第二階段「衝突定級」明確區分無解三級與有通關一級，避免過度放大已化解之沖。",
    arbitrationRule: "流年雖見單柱刑沖，但同年與原局或大運構成有力六合／三合通關者，風險扣分減半並標註解救來源。",
    counterfactualCheck: "若合化後反成忌神局（合忌為患），則不予降級並恢復高壓警示。",
  },
  {
    ruleId: "BQA-T06",
    title: "三口徑跨界反事實降階（hourPillarVaries）",
    category: "口徑邊界",
    classicBasis: "BaziQA v2.3.0 117 命例實測：35 例非標準 UTC+8、12 例因 stated／clock／true_solar 口徑差異改變時柱。",
    empiricalFinding: "海外或歷史夏令時出生者若未標註口徑跨界，單憑一組時柱斷子女、晚運或紫微命宮極易全盤偏移。",
    arbitrationRule: "偵測到 hourPillarVaries 或 dayPillarVaries 時，所有依賴時柱的分科信心上限強制封頂於「中」，並並列相鄰時辰驗證點。",
    counterfactualCheck: "若命主實際過往事件更吻合相鄰時辰（如 stated 與 true_solar 差一柱），應優先切換口徑重驗。",
  },
  {
    ruleId: "BQA-T07",
    title: "晚子時 23:00 子初換日跨系統一致校驗",
    category: "口徑邊界",
    classicBasis: "BaziQA v2.3.0 修正 5 例晚子時命盤，統一採 lunar EightChar.setSect(1) 與 iztro 紫微 23:00 換日同步。",
    empiricalFinding: "若八字採 sect=2（00:00 換日）而紫微採 23:00 換日，雙系統日主與時干會出現結構性錯位。",
    arbitrationRule: "預設採用 sect=1 確保八字與紫微日柱時柱一致；僅於使用者顯式指定 sect=2 時標註跨系統口徑差異。",
    counterfactualCheck: "出生於 23:00–23:59 者若對日主性格感應偏弱，建議對照 sect=2 盤面做雙向驗證。",
  },
  {
    ruleId: "BQA-T08",
    title: "精簡訊號優先於無差別厚盤堆疊",
    category: "反偏差校準",
    classicBasis: "BaziQA v2.3.0（2026-12）12 組對照實驗：無差別堆疊神煞與雙厚盤未帶來統計顯著增益。",
    empiricalFinding: "厚盤全量塞入過多無關次要神煞與宮位會稀釋主軸，甚至在靜態題誘發過度聯想。",
    arbitrationRule: "對外 MCP 與 AI 推論採「基礎四柱＋主導觸發常駐，依提問領域按需注入」策略（thin / focused 模式）。",
    counterfactualCheck: "若精簡盤出現訊號不足（如空宮借星或原局暗合），再展開完整 12 宮與全柱互動輔助判讀。",
  },
  {
    ruleId: "BQA-T09",
    title: "反長敘述與戲劇化偏差護欄",
    category: "反偏差校準",
    classicBasis: "BaziQA v2.3.0 誤差分析：前沿模型普遍偏愛字數更長、情節更戲劇化的錯誤選項。",
    empiricalFinding: "多數普通年份與命例的真實經歷偏向平穩或漸進調整，而非每遇沖刑即斷重大災變。",
    arbitrationRule: "未達 L3 主導覆寫門檻之年份，禁止輸出誇張極端措辭；強制附帶平實版誠實定調與可證偽現實檢核。",
    counterfactualCheck: "若當年無 L2/L3 警報且大運平穩，應直接定調為「蓄能微調年」而非強行編造轉折事件。",
  },
  {
    ruleId: "BQA-T10",
    title: "比劫奪財／陽刃無制破格降階",
    category: "反偏差校準",
    classicBasis: "《子平真詮・論陽刃》：陽刃喜官殺制伏或食傷洩秀，若比劫疊見無制則主財散與早運波折。",
    empiricalFinding: "BaziQA 實測中，模型易將身強陽刃誤判為「事業財運極佳」，忽略比劫奪財造成的現實降階。",
    arbitrationRule: "日主過旺且比劫奪財無有力官殺／食傷引化時，自動觸發 extremeImbalanceAlert 並調降財運與學歷高估傾向。",
    counterfactualCheck: "若行運進入有力官殺或食傷大運，則原局陽刃轉為「開疆破局動能」，解除降階警報。",
  },
  {
    ruleId: "BQA-T11",
    title: "火炎土燥／寒木向陽調候先於扶抑",
    category: "時間組合",
    classicBasis: "《窮通寶鑑》：冬月寒凝非火不暖，夏月燥烈非水不潤，調候未得則格局難舒。",
    empiricalFinding: "極端寒燥命局若只用扶抑身強弱推算流年，常在調候到位之年誤判為忌神年。",
    arbitrationRule: "四合用神檢出調候失衡時，流年遇濕土／癸壬水（治燥）或丙丁火（治寒）須額外給予正面修正。",
    counterfactualCheck: "若調候用神虛浮無根又遭合克，則僅止於短期喘息而非根本翻轉。",
  },
  {
    ruleId: "BQA-T12",
    title: "靜態結構題與動態應期題分離推理",
    category: "反偏差校準",
    classicBasis: "BaziQA 論文 §IV-C：靜態屬性（性格、六親）與動態應期（流年、精確年份）需採不同推理深度。",
    empiricalFinding: "對靜態直覺題強行套用繁複多階段流年推演反而可能導致過擬合掉分。",
    arbitrationRule: "靜態結構（性格／家庭背景）優先錨定原局月令、十神與紫微命父宮；動態應期才啟動三層時間組合排序。",
    counterfactualCheck: "當靜態原局與當下流年方向相反時，明確區分「長期底色」與「短期氣候」，避免混為一談。",
  },
];

export function auditTemporalHardRules(params: {
  hasThreeLayerConvergence: boolean;
  hasExtremeImbalance: boolean;
  hourPillarVaries: boolean;
  hasDominantL3: boolean;
  isLateZi: boolean;
}): TemporalHardRule[] {
  const triggeredIds = new Set<string>(["BQA-T08", "BQA-T09", "BQA-T12"]);
  if (params.hasThreeLayerConvergence) triggeredIds.add("BQA-T01");
  if (params.hasDominantL3) {
    triggeredIds.add("BQA-T02");
    triggeredIds.add("BQA-T03");
    triggeredIds.add("BQA-T05");
  }
  if (params.hourPillarVaries) triggeredIds.add("BQA-T06");
  if (params.isLateZi) triggeredIds.add("BQA-T07");
  if (params.hasExtremeImbalance) {
    triggeredIds.add("BQA-T10");
    triggeredIds.add("BQA-T11");
  }
  return BAZI_TEMPORAL_HARD_RULES.filter((r) => triggeredIds.has(r.ruleId));
}
