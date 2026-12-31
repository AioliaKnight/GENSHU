#!/usr/bin/env node
/**
 * MingLi Studio — Automated GitHub Metaphysics Research & Knowledge Base Sync Pipeline
 *
 * Commands:
 *   npm run kb:sync    -> Live-verify curated GitHub repos, discover trending new repos,
 *                         audit all local classical canon DBs, and regenerate:
 *                         - src/lib/data/githubResearchCatalog.generated.ts
 *                         - src/lib/data/kbManifest.generated.ts
 *   npm run kb:audit   -> Fast offline integrity audit of all local classical canon databases
 *                         (zero network calls; fails fast on missing keys/empty fields).
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "src/lib/data");
const MODE = process.argv.includes("--audit-only")
  ? "audit"
  : process.argv.includes("--manifest-only")
    ? "manifest"
    : "sync";

/** Curated core live GitHub metaphysics repos across East & West traditions */
const CURATED_REPOS = [
  { repo: "Renhuai123/ziwei-doushu", domain: "紫微斗數・天紀古籍", camp: "東方古法", books: ["紫微斗數全書", "骨髓賦", "倪海廈天紀", "北派飛星四化"] },
  { repo: "jangviktor-web/nihaixia", domain: "天紀紫微・易經與中醫辨證", camp: "東方古法", books: ["天紀紫微", "易經八卦", "黃帝內經"] },
  { repo: "FANzR-arch/Numerologist_skills", domain: "防幻覺確定性術數工程框架", camp: "跨體系演算法", books: ["奇門遁甲", "紫微斗數確定性排盤"] },
  { repo: "china-testing/bazi", domain: "四柱八字刑沖合會與神煞", camp: "東方古法", books: ["淵海子平", "三命通會56神煞", "合婚演算法"] },
  { repo: "6tail/lunar-javascript", domain: "萬年曆・八字十神與神煞宜忌核心庫", camp: "東方古法", books: ["老黃曆", "協紀辨方書", "八字神煞宜忌"] },
  { repo: "6tail/tyme4ts", domain: "新一代 TypeScript 曆法干支與節氣精算", camp: "東方古法", books: ["精準節氣", "干支紀年曆法"] },
  { repo: "cantian-ai/bazi-mcp", domain: "四柱八字結構化排盤 MCP 伺服器", camp: "東方古法", books: ["四柱八字", "神煞藏干十神"] },
  { repo: "waterbeside/lunisolar", domain: "TypeScript 八字四柱・神煞宜忌與納音引擎", camp: "東方古法", books: ["八字神煞", "建除十二神", "五行納音"] },
  { repo: "qianye-wuyu/yueyuan-bazi", domain: "躍淵子平八字研究系統（規則分層與反證）", camp: "東方古法", books: ["子平真詮", "人元司令分野", "變格四態"] },
  { repo: "HeiGeAi/HeiGe-SuanMing", domain: "可審計確定性八字紫微奇門腳本排盤", camp: "跨體系演算法", books: ["八字神煞", "紫微斗數", "奇門梅花"] },
  { repo: "mystilight/mystilight-8char", domain: "《淵海子平》完整神煞體系純 JS 八字引擎", camp: "東方古法", books: ["淵海子平", "星平會海完整神煞"] },
  { repo: "Ficere/bonefate", domain: "袁天罡八字稱骨重量精算", camp: "東方古法", books: ["袁天罡稱骨歌"] },
  { repo: "SylarLong/iztro", domain: "紫微斗數排盤引擎", camp: "東方古法", books: ["中州派紫微", "三合四化"] },
  { repo: "SylarLong/react-iztro", domain: "紫微星盤 React 元件", camp: "東方古法", books: ["紫微斗數十二宮"] },
  { repo: "learnwithu/mingli-master", domain: "紫微命盤深解技能", camp: "東方古法", books: ["紫微斗數實盤解讀"] },
  { repo: "ziweiknows/ziwei-chart", domain: "紫微真太陽時排盤", camp: "東方古法", books: ["紫微斗數", "真太陽時"] },
  { repo: "jinchenma94/bazi-skill", domain: "八字經典典籍庫", camp: "東方古法", books: ["窮通寶鑑", "滴天髓", "三命通會", "淵海子平", "子平真詮"] },
  { repo: "DestinyLinker/MingLi-Bench", domain: "八字紫微評測基準", camp: "跨體系演算法", books: ["四柱八字", "紫微斗數"] },
  { repo: "ChenJiangxi/BaziQA", domain: "17屆全球算命師大賽555題八字紫微評測基準（arXiv:2602.12889）", camp: "跨體系演算法", books: ["八字紫微合推基準", "23:00晚子時口徑"] },
  { repo: "hhszzzz/taibu", domain: "太卜多術數確定性核心與細粒度 MCP（四柱反推・時辰定盤・純事實合盤）", camp: "跨體系演算法", books: ["四柱反推公曆", "十二時辰往事定盤", "純事實合盤"] },
  { repo: "hhszzzz/taibu", domain: "多術數排盤與占決", camp: "東方古法", books: ["六爻", "梅花易數", "奇門遁甲", "大六壬"] },
  { repo: "Brhiza/mingyu", domain: "全術數結構化引擎", camp: "東方古法", books: ["八字", "紫微", "奇門", "小六壬"] },
  { repo: "Horace-Maxwell/horosa-skill", domain: "玄學術數綜合工具", camp: "跨體系演算法", books: ["傳統術數體系"] },
  { repo: "banderzhm/ZhouYiLab", domain: "八大術數 C++ 計算引擎", camp: "跨體系演算法", books: ["大六壬", "六爻", "三命通會", "紫微", "奇門"] },
  { repo: "ChesterRa/mingpan", domain: "中華術數確定性 MCP", camp: "東方古法", books: ["八字", "紫微", "六爻", "梅花", "大六壬", "奇門"] },
  { repo: "openfate-ai/openfate-mcp", domain: "八字紫微西洋三庫", camp: "跨體系演算法", books: ["83 紫微格局", "36 占星圖形"] },
  { repo: "6tail/lunar-typescript", domain: "農曆節氣干支精算", camp: "東方古法", books: ["萬年曆", "協紀辨方書", "道曆28宿"] },
  { repo: "ZHENYI-ORG/Zhenyi-bazi", domain: "盲派八字與神煞", camp: "東方古法", books: ["盲派三垣", "盲派做功"] },
  { repo: "muyen/decoding-iching", domain: "周易64卦結構與象傳", camp: "東方古法", books: ["周易", "十翼易傳", "衛禮賢易經"] },
  { repo: "jianxinss/iching-64-motion", domain: "易經64卦結構視覺化", camp: "東方古法", books: ["周易64卦", "錯綜互卦"] },
  { repo: "kentang2017/ichingshifa", domain: "周易大衍筮法・京房易與錯綜互卦", camp: "東方古法", books: ["周易筮法", "京房易", "錯綜互卦"] },
  { repo: "GaoRenYouShu/XuanJiPaiPan", domain: "玄機排盤・河洛理數元氣化工與流年變爻", camp: "東方古法", books: ["河洛理數", "鐵板神數", "大衍筮法"] },
  { repo: "NoPuzzle/zhiyi", domain: "知易 PWA・周易64卦辭384爻辭與用九用六", camp: "東方古法", books: ["周易經文", "384爻辭", "周易正義"] },
  { repo: "Lyzbn/GuanXiang-Firmware", domain: "觀象固件・維基文庫周易384爻辭與小象全句", camp: "東方古法", books: ["周易經文", "384爻辭", "小象傳"] },
  { repo: "Gaomin-today/lingxing-calendar", domain: "靈星曆・河洛理數先後天命卦與流年流月值日", camp: "東方古法", books: ["河洛理數", "先後天命卦", "值年值月卦"] },
  { repo: "godvstoaa/bat-tu-dung-than", domain: "河洛理數命卦橋接八字四柱與周易64卦", camp: "東方古法", books: ["河洛理數", "先後天命卦", "元堂爻"] },
  { repo: "Horace-Maxwell/Horosa-Web-App-comprehensively-improved-MacOS", domain: "河洛理數先後天命卦與爻辭排盤", camp: "東方古法", books: ["河洛理數", "先後天命卦"] },
  { repo: "muyen/meihua-yishu", domain: "梅花易數體用生剋與卦象推演", camp: "東方古法", books: ["梅花易數", "體用生剋"] },
  { repo: "RubyCcll/guanwei", domain: "九術排盤（八字・紫微・星盤・奇門・六爻六壬）", camp: "跨體系演算法", books: ["九術統合排盤"] },
  { repo: "Johnson-Jia/liuyao-divination", domain: "京房納甲六爻引擎", camp: "東方古法", books: ["卜筮正宗", "增刪卜易"] },
  { repo: "qfdk/qimen", domain: "時家轉盤奇門引擎", camp: "東方古法", books: ["奇門遁甲統宗", "81剋應格"] },
  { repo: "kentang2017/kinqimen", domain: "日家／時家／刻家奇門", camp: "東方古法", books: ["金函玉鏡", "御定奇門寶鑑"] },
  { repo: "kentang2017/kinliuren", domain: "大六壬三傳四課引擎", camp: "東方古法", books: ["大六壬指南", "壬歸"] },
  { repo: "perfhelf/bigfishmarquis-qimen", domain: "時家奇門81格局", camp: "東方古法", books: ["奇門遁甲統宗", "御定奇門寶鑑"] },
  { repo: "voidforall/fengshui.skill", domain: "玄空飛星與八宅風水", camp: "東方古法", books: ["沈氏玄空學", "八宅明鏡", "協紀辨方書"] },
  { repo: "zqzess/holiday-and-chinese-almanac-calendar", domain: "中國傳統老黃曆與節氣擇日", camp: "東方古法", books: ["老黃曆", "二十四節氣", "神煞宜忌"] },
  { repo: "baranwang/mcp-tung-shing", domain: "通勝擇吉 MCP 工具（黃道吉日與方位）", camp: "東方古法", books: ["通勝黃曆", "每日方位宜忌"] },
  { repo: "ShousenZHANG/chinese-fortune", domain: "八字紫微風水玄空推算", camp: "東方古法", books: ["下元九運玄空", "流年飛星", "羅盤立極"] },
  { repo: "h4x0r/stem-branch", domain: "天干地支與六甲羅盤干支運算", camp: "東方古法", books: ["天干地支", "二十四山分金"] },
  { repo: "dreamhunter2333/chatgpt-tarot-divination", domain: "多術數占卜與塔羅梅花", camp: "跨體系演算法", books: ["偉特塔羅", "梅花易數", "康熙五格"] },
  { repo: "ml8s/liki", domain: "多派術數推演技能", camp: "跨體系演算法", books: ["八字", "紫微", "六爻", "奇門", "風水"] },
  { repo: "vedika-io/xalen-ephemeris", domain: "多傳統天文星曆", camp: "西方占星與身心", books: ["西洋占星", "吠陀占星 Jyotish"] },
  { repo: "g-battaglia/kerykeion", domain: "數據驅動西洋占星與行運相位", camp: "西方占星與身心", books: ["Tropical Natal & Transits", "Synastry"] },
  { repo: "AstroDraw/AstroChart", domain: "TypeScript 專業 SVG 星盤繪圖", camp: "西方占星與身心", books: ["Astrological SVG Wheel"] },
  { repo: "cosinekitty/astronomy", domain: "零依賴 NASA VSOP87/ELP2000 天文星曆與真太陽時核心", camp: "西方占星與身心", books: ["NASA VSOP87", "ELP2000 Ephemeris"] },
  { repo: "jdempcy/hdkit", domain: "開源人類圖 Bodygraph SVG 與閘門通道計算工具組", camp: "西方占星與身心", books: ["Human Design Bodygraph", "64 Gates & 36 Channels"] },
  { repo: "sivan/heti", domain: "赫蹏中文古籍與專論排版美學規範（中西混排與標點擠壓）", camp: "AI 工程與設計系統", books: ["中文排版規範", "宋版古籍閱讀韻律"] },
  { repo: "anthropics/skills", domain: "Anthropic 官方 Agent Skills 漸進式揭露標準", camp: "AI 工程與設計系統", books: ["Agent Skills Spec", "frontend-design"] },
  { repo: "vercel-labs/agent-skills", domain: "Vercel 官方前端效能、無障礙與元件組合 Agent Skills", camp: "AI 工程與設計系統", books: ["react-best-practices", "web-design-guidelines", "composition-patterns"] },
  { repo: "obra/superpowers", domain: "實戰級 AI 代理 TDD、系統化除錯與完稿驗證技能集", camp: "AI 工程與設計系統", books: ["systematic-debugging", "verification-before-completion"] },
  { repo: "nextlevelbuilder/ui-ux-pro-max-skill", domain: "跨平台專業 UI/UX 設計智慧與視覺系統技能", camp: "AI 工程與設計系統", books: ["UI/UX Design Intelligence"] },
  { repo: "travisvn/awesome-claude-skills", domain: "社群精選 Agent Skills（含 Playwright E2E、D3 與安全稽核）", camp: "AI 工程與設計系統", books: ["playwright-skill", "claude-d3js-skill"] },
  { repo: "0xStarcat/CircularNatalHoroscopeJS", domain: "黃道宮位與本命盤純JS引擎", camp: "西方占星與身心", books: ["Placidus & Whole Sign Houses"] },
  { repo: "morphatic/astrologyjs", domain: "TypeScript 本命行運與合盤運算", camp: "西方占星與身心", books: ["Natal, Transit & Composite Charts"] },
  { repo: "teal33t/jyotish-api", domain: "印度吠陀占星 REST API", camp: "北歐與印度古占", books: ["Brihat Parashara Hora Shastra", "Vimshottari Dasha"] },
  { repo: "schokee/Astrolo", domain: "人類圖與基因天命", camp: "西方占星與身心", books: ["Rave I'Ching 64 Gates", "Gene Keys"] },
  { repo: "dturkuler/humandesign_api", domain: "人類圖類型・輪迴交叉與分定義橋接閘門", camp: "西方占星與身心", books: ["Human Design BodyGraph", "Incarnation Cross & Bridging Gates"] },
  { repo: "adamblvck/open_777", domain: "卡巴拉 Liber 777 對應表", camp: "西方占星與身心", books: ["Liber 777", "黃金黎明對應典"] },
  { repo: "aj07mm/liber777json", domain: "卡巴拉四界色階 JSON", camp: "西方占星與身心", books: ["Liber 777 Four Scales"] },
  { repo: "avi-perl/Hebrew", domain: "希伯來 Gematria 引擎", camp: "西方占星與身心", books: ["Sefer Yetzirah", "Gematria"] },
  { repo: "dariusk/corpora", domain: "偉特78張塔羅開源語料", camp: "西方占星與身心", books: ["Rider-Waite-Smith 78 Cards", "Tarot Interpretations (Mark McElroy)"] },
  { repo: "ekelen/tarot-api", domain: "A.E. Waite 原典塔羅 API", camp: "西方占星與身心", books: ["The Pictorial Key to the Tarot (1910)"] },
  { repo: "Tarotoo-com/tarotoo-tarot-dataset", domain: "偉特塔羅結構化牌義資料集", camp: "西方占星與身心", books: ["Rider-Waite-Smith Tarot Meanings"] },
  { repo: "secondwindlimited/tarovia-tarot-card-meanings", domain: "英繁雙語78張偉特塔羅牌義庫", camp: "西方占星與身心", books: ["Bilingual RWS 78 Tarot Meanings"] },
  { repo: "renanbotasse/tarot", domain: "互動式78張塔羅翻牌體驗", camp: "西方占星與身心", books: ["Interactive 78-Card Tarot Deck"] },
  { repo: "skorykh-work/tarot-card-meanings", domain: "多語系78張偉特塔羅扁平化牌義與單句建議庫（Nightarot）", camp: "西方占星與身心", books: ["Nightarot 78 RWS Meanings (CC BY 4.0)"] },
  { repo: "secondwindlimited/awesome-tarot-resources", domain: "開源塔羅資料集、API與牌面資源精選總目", camp: "西方占星與身心", books: ["Curated Open-Source Tarot Datasets & APIs"] },
  { repo: "krates98/tarotcardapi", domain: "結構化78張塔羅正逆位牌義與關鍵字 REST API", camp: "西方占星與身心", books: ["RWS Structured Tarot Card API"] },
  { repo: "LindseyB/tarot-api", domain: "輕量級偉特塔羅 JSON 資料模型與牌陣介面", camp: "西方占星與身心", books: ["Lightweight RWS Tarot JSON Schema"] },
  { repo: "GaoJiasheng/DestinyOS", domain: "可重現種子塔羅牌陣幾何座標與抽牌儀式引擎", camp: "跨體系演算法", books: ["Seeded Tarot Spread Coordinates & Ritual UX"] },
  { repo: "mamta-epili/tarot-spread-sdk", domain: "零依賴確定性 TypeScript 78 張塔羅與 8 套牌陣 SDK", camp: "西方占星與身心", books: ["Deterministic 78-Card & 8-Spread TS SDK"] },
  { repo: "RoxyAPI/ui", domain: "西洋占星、人類圖與塔羅牌陣 Web 視覺元件庫", camp: "西方占星與身心", books: ["Web Tarot Spread & Astrology UI Components"] },
  { repo: "fbosch/rune-converter", domain: "北歐古弗薩克音韻轉換", camp: "北歐與印度古占", books: ["Elder Futhark 24 Runes"] },
  { repo: "stscoundrel/riimut", domain: "北歐多體系盧恩古字雙向轉寫（Elder/Younger/Futhorc）", camp: "北歐與印度古占", books: ["Elder Futhark", "Younger Futhark", "Anglo-Saxon Futhorc"] },
  { repo: "divanvisagie/runify", domain: "古弗薩克／維京小弗薩克音韻雙字母轉寫標準", camp: "北歐與印度古占", books: ["Elder Futhark", "Younger Futhark"] },
  { repo: "evoluteur/rune-reading", domain: "北歐盧恩抽石陣法與三大群組互動解讀", camp: "北歐與印度古占", books: ["Elder Futhark Spreads"] },
  { repo: "prisriorg/jyotish", domain: "印度吠陀占星 Panchangam・Sade Sati 與 D9 九分盤 TypeScript 庫", camp: "北歐與印度古占", books: ["Brihat Parashara Hora Shastra", "Panchangam", "Navamsha D9"] },
  { repo: "HariEshwar-J-A/node-jhora", domain: "Node/TS 專業級吠陀 16 分盤與 Jaimini 引擎", camp: "北歐與印度古占", books: ["True Chitrapaksha Ayanamsa", "D1-D60 Divisional Charts"] },
  { repo: "fusionstrings/panchangam", domain: "Rust/WASM 高精度印度吠陀 Panchangam（Tithi・Nakshatra・Yoga）", camp: "北歐與印度古占", books: ["Udaya Tithi", "27 Nitya Yogas"] },
  { repo: "gaaiyun/FOR-BAZI", domain: "玄冥確定性八字排盤・18 邊界命例校驗與防幻覺 AI 命盤匯出", camp: "東方古法", books: ["窮通寶鑑", "十二長生", "四柱邊界對拍"] },
  { repo: "Sudo-Biao/Chinese-Metaphysics-Platform", domain: "自託管四柱・紫微・奇門與整卷典籍引文溯源平台", camp: "跨體系演算法", books: ["四柱八字", "紫微斗數", "奇門遁甲"] },
  { repo: "x-haose/x-ziwei", domain: "Rust/MCP 紫微斗數開放式 JSON 知識包服務", camp: "東方古法", books: ["紫微斗數", "開放知識包契約"] },
  { repo: "lizecheng2021-maker/metaphysics-synthesis-skill", domain: "八字・梅花・六爻・風水・塔羅輸入契約與用神規則庫", camp: "跨體系演算法", books: ["納甲六爻用神", "形家優先風水"] },
  { repo: "CReizner/SharpAstrology.HumanDesign", domain: "人類圖輪迴交叉・分定義・行運與合盤通道運算引擎", camp: "西方占星與身心", books: ["Human Design BodyGraph", "Incarnation Cross"] },
  { repo: "john-walks-slow/open-iching", domain: "開放《周易》六十四卦與十翼（彖傳／象傳／序卦）結構化 JSON 庫", camp: "東方古法", books: ["周易", "十翼易傳"] },
  // 2026 Live-Verified East-West Metaphysics & MCP Architecture Repositories
  { repo: "openfate-ai/bazi-engine", domain: "子平八字・可追溯規則證據鏈與歷史 DST", camp: "東方古法", books: ["子平真詮", "窮通寶鑑", "三命通會", "滴天髓闡微"] },
  { repo: "ai-freer/fortune-skill", domain: "八字紫微・雙時基與節氣／子時交界防護", camp: "東方古法", books: ["子平真詮", "紫微斗數全書"] },
  { repo: "Johnson-Jia/ziwei-bazi-reading", domain: "八字四參合定用（旺衰×格局×調候×流通）與正向轉化", camp: "跨體系演算法", books: ["子平真詮", "窮通寶鑑", "紫微斗數"] },
  { repo: "LouisLin0723/ziwei-bench", domain: "紫微斗數確定性排盤評測與流派慣例基準", camp: "東方古法", books: ["紫微斗數流派慣例"] },
  { repo: "AdrienSterling/yigram-najia-rules", domain: "京房六爻納甲靜態規則表（宮位・六親・世應・用神）", camp: "東方古法", books: ["卜筮正宗", "京房納甲"] },
  { repo: "kanripo/KR3g0042", domain: "Kanripo KR3g 術數古籍：《三命通會》明本數位原典", camp: "東方古法", books: ["三命通會"] },
  { repo: "TheCrazyAnt/bazi-ziwei", domain: "八字×紫微確定性排盤與四步回測分析方法論", camp: "跨體系演算法", books: ["子平真詮", "紫微斗數全書", "回測驗運與淨收益方法論"] },
  { repo: "mm7382/free-iching-bazi-ziwei-astrology-learning", domain: "易經六十四卦・八字・紫微與星盤白話學習資源庫", camp: "跨體系演算法", books: ["周易六十四卦白話註解", "東西方入門詞典"] },
  { repo: "Crazycreate/liuyao", domain: "六爻×大六壬同刻雙盤四維度互證確定性架構", camp: "東方古法", books: ["增刪卜易", "大六壬指南", "四維度雙盤互證"] },
  { repo: "MrJelly/QiMenDunJia", domain: "模組化 TypeScript 奇門遁甲與曆法快照解耦引擎", camp: "東方古法", books: ["奇門遁甲統宗", "tyme4ts 曆法橋接"] },
  { repo: "arc119226/qimen_dunjia", domain: "奇門遁甲獨立格局判定器架構", camp: "東方古法", books: ["奇門遁甲格局判定"] },
  { repo: "jinjingzhong/ziwei-web", domain: "紫微斗數・四化互飛合盤與命格分享卡", camp: "東方古法", books: ["中州派紫微斗數", "四化飛星合盤"] },
  { repo: "ChiShengChen/bazaar-of-fates", domain: "十一脈統合・七政四餘與雙人合盤", camp: "跨體系演算法", books: ["果老星宗", "七政四餘", "紫微全空間驗證"] },
  { repo: "wolke/yijing-fengshui", domain: "易經陽宅・九宮名位六十四卦診斷", camp: "東方古法", books: ["易經陽宅學說", "八宅名位長幼有序"] },
  { repo: "limcheekin/qishui", domain: "後天八卦九宮・奇門八門與二十四山互動羅盤", camp: "東方古法", books: ["奇門遁甲", "玄空二十四山"] },
  { repo: "heavyblotto/caelus", domain: "西洋占星・地理占星 ACG 與 MCP 工具", camp: "西方占星與身心", books: ["希臘古典占星", "地理占星 ACG"] },
  { repo: "katelouie/stellium", domain: "現代占星・SVG 與出版級命書排版引擎", camp: "西方占星與身心", books: ["Swiss Ephemeris", "Natal & Transit Charts"] },
  { repo: "swisseph-js/swisseph", domain: "Swiss Ephemeris 現代 TypeScript／WASM 天文星曆封裝", camp: "西方占星與身心", books: ["Swiss Ephemeris"] },
  { repo: "sa3952/Armillary", domain: "希臘古典占星・歲運推進（Annual Profections）與主星定位", camp: "西方占星與身心", books: ["Hellenistic Astrology", "Annual Profections"] },
  { repo: "joyozhang333-lgtm/human-design-llm", domain: "人類圖・防編造校驗與反宿命語氣回歸框架", camp: "西方占星與身心", books: ["Rave I'Ching", "BodyGraph 決定性校驗"] },
  { repo: "artvitu/human-design-mcp", domain: "人類圖四箭頭生活變數（PHS／環境／視角／動機）MCP", camp: "西方占星與身心", books: ["Human Design Variables", "PHS"] },
  { repo: "northtara/jyotishganit", domain: "印度吠陀占星・Vimshottari 大運與恆星曆精算", camp: "北歐與印度古占", books: ["Brihat Parashara Hora Shastra", "Vimshottari Dasha"] },
  { repo: "RoxyAPI/jyotish-vedic-astrology-app", domain: "Next.js 印度吠陀占星 Panchangam 與流年次運應用", camp: "北歐與印度古占", books: ["Panchangam", "Antardasha / Bhukti"] },
  { repo: "gr8monk3ys/numerology", domain: "畢達哥拉斯生命靈數・四大高峰・挑戰與業力債引擎", camp: "西方占星與身心", books: ["Pythagorean Numerology", "Four Pinnacles"] },
  { repo: "arcanaland/esoterica", domain: "偉特塔羅黃金黎明占星對應・旬度與元素尊貴資料集", camp: "西方占星與身心", books: ["Golden Dawn Book T", "Rider-Waite-Smith"] },
  { repo: "arcanascore/awesome-astrology-skills", domain: "2026 東西方命理 AI Agent Skill 與 MCP 協議精選目錄", camp: "跨體系演算法", books: ["MCP 2026", "Astrology & Metaphysics Skills"] },
  // 2026-12 Extended Multi-School Metaphysics, Ephemeris & MCP Moat Repositories
  { repo: "ChesterRa/mingpan", domain: "中華六術確定性事實層 MCP 排盤服務（Facts-Only 零幻覺契約）", camp: "跨體系演算法", books: ["八字", "紫微斗數", "六爻", "梅花易數", "大六壬", "奇門遁甲"] },
  { repo: "openfate-ai/openfate-mcp", domain: "MCP Registry 16 工具本機確定性東西命盤伺服器（真太陽時邊界校準）", camp: "跨體系演算法", books: ["四柱八字", "紫微斗數", "西洋星盤", "真太陽時"] },
  { repo: "Brhiza/mingyu", domain: "48 項術數全本地排盤與 MCP／CLI 統合工作台", camp: "跨體系演算法", books: ["八字", "紫微", "奇門", "六爻", "偉特塔羅"] },
  { repo: "SihyeonJeon/legend-saju", domain: "高效能可追溯源碼之八字・紫微・奇門・大六壬運算引擎與 MCP", camp: "東方古法", books: ["四柱八字", "紫微斗數", "奇門遁甲", "大六壬"] },
  { repo: "SiwuXue/ziwei-mcp", domain: "紫微斗數專精 MCP 服務器與格局視覺化剖析", camp: "東方古法", books: ["紫微斗數全書", "紫微格局解析"] },
  { repo: "arthiqlabs/vedaksha", domain: "高精度 Rust／WASM 印度吠陀占星（Kundli・Panchanga・Vargas）與 MCP", camp: "北歐與印度古占", books: ["Brihat Parashara Hora Shastra", "Panchanga", "Vargas"] },
  { repo: "Dhruvil-8/VedicJyotish", domain: "純前端 WASM 吠陀 Parashari 十六分盤・Shadbala 與 Ashtakavarga 引擎", camp: "北歐與印度古占", books: ["Shadbala", "Ashtakavarga", "Vimshottari Dasha"] },
  { repo: "adamblvck/iching-wilhelm-dataset", domain: "衛禮賢（Wilhelm/Baynes）周易六十四卦英譯結構化 JSON／CSV 資料集", camp: "東方古法", books: ["I Ching (Wilhelm/Baynes)", "周易六十四卦"] },
  { repo: "bollwarm/ZHOUYI", domain: "《周易》六十四卦原典與十翼易傳結構化資料集", camp: "東方古法", books: ["周易經文", "十翼易傳"] },
  { repo: "metabismuth/tarot-json", domain: "偉特與傳統歷史塔羅（含馬賽脈絡）結構化 78 張 JSON 資料集", camp: "西方占星與身心", books: ["Rider-Waite-Smith", "Tarot de Marseille"] },
  { repo: "chinese-poetry/chinese-poetry-npm", domain: "中華古詩詞大型開源語料庫・詩經楚辭唐詩宋詞論語", camp: "東方古法", books: ["詩經", "楚辭", "全唐詩", "全宋詞", "論語", "千字文"] },
  { repo: "wrk226/get_chinese_name", domain: "中華古典詩詞典籍取名引擎・六大經典語料篩選", camp: "東方古法", books: ["詩經", "楚辭", "唐詩", "宋詞", "周易", "論語"] },
  { repo: "shadcn-ui/ui", domain: "現代可組合無障礙設計系統與開源 UI 元件架構規範", camp: "跨體系演算法", books: ["Accessible UI Architecture", "Radix Primitives"] },
  { repo: "pacocoursey/cmdk", domain: "零延遲鍵盤優先全域指令面板（⌘K Command Palette）互動模式", camp: "跨體系演算法", books: ["Keyboard-First UX", "Command Menu Pattern"] },
  { repo: "emilkowalski/sonner", domain: "設計工程微互動・自訂緩動曲線・減少動態與零殘影切換準則", camp: "跨體系演算法", books: ["Design Engineering", "Web Interface Motion"] },
  { repo: "nextlevelbuilder/ui-ux-pro-max-skill", domain: "AI 介面設計智慧與 194 條生產級 UI/UX 稽核規範（含 IME 防衝突）", camp: "跨體系演算法", books: ["UI/UX Pro Max Checklist", "IME-Safe Shortcuts"] },
  { repo: "emilkowalski/vaul", domain: "手機端 iOS 原生抽屜（Bottom Sheet）動效曲線與單手拇指操作典範", camp: "跨體系演算法", books: ["Mobile Drawer UX", "Thumb-Zone Navigation"] },
  { repo: "phazurlabs/sumi", domain: "Mobile-First 漸進式揭露（Progressive Disclosure）與手機減噪設計規範", camp: "跨體系演算法", books: ["Mobile UX Design Skill", "Content-First Hierarchy"] },
  { repo: "radix-ui/primitives", domain: "無樣式 WAI-ARIA 無障礙互動原語（Dialog・Tabs・Accordion）", camp: "跨體系演算法", books: ["WAI-ARIA Authoring Practices", "Radix Primitives"] },
  { repo: "adobe/react-spectrum", domain: "Adobe React Aria 跨裝置焦點管理・上下文說明與漸進式揭露規範", camp: "跨體系演算法", books: ["React Aria", "ContextualHelp Pattern"] },
  { repo: "ariakit/ariakit", domain: "Roving Tabindex 鍵盤巡航與零延遲複合元件無障礙實作庫", camp: "跨體系演算法", books: ["Roving Tabindex", "Composite Widgets"] },
  { repo: "touchine-ojo/OJO-Design-Skills", domain: "8pt 間距系統・編輯級留白節奏與裝置密度分層設計規範", camp: "跨體系演算法", books: ["8pt Spacing Grid", "Editorial Card Density"] },
  { repo: "vercel/turborepo", domain: "單一核心多殼應用（Single-Core Multi-App Monorepo）任務管線與快取邊界規範", camp: "跨體系演算法", books: ["Turborepo Skill", "Monorepo Workspace Architecture"] },
  { repo: "supabase/agent-skills", domain: "PostgreSQL 效能索引・Row-Level Security (RLS) 與 Single GENSHU ID 帳號安全規範", camp: "跨體系演算法", books: ["Supabase Postgres Best Practices", "RLS Policy Design"] },
  { repo: "RevenueCat/purchases-capacitor", domain: "iOS StoreKit / Android Play Billing 雙平台訂閱託管與 Web 匯流 SDK", camp: "跨體系演算法", books: ["RevenueCat Capacitor", "Cross-Platform IAP Entitlements"] },
  { repo: "amannn/next-intl", domain: "Next.js App Router 型別安全多語系字典（en / zh-TW / ja）國際化基礎架構", camp: "跨體系演算法", books: ["Next-Intl Typed i18n", "App Router Localization"] },
  { repo: "coreyhaines31/marketingskills", domain: "倫理付費牆轉換（Value-Before-Ask）・年繳優先定價與零暗黑模式訂閱 CRO 規範", camp: "跨體系演算法", books: ["Paywall Upgrade CRO", "Mobile Subscription Paywalls"] },
  { repo: "sickn33/antigravity-awesome-skills", domain: "Antigravity / Gemini CLI / Claude Code 全端代理技能百科與自動化工作流目錄", camp: "跨體系演算法", books: ["Antigravity Awesome Skills", "Agentic Workflows"] },
  // v9.94 Newly Researched Classical Datasets, Multi-Tradition Engines & Ephemeris Benchmarks
  { repo: "Rosmaryn-Dev/rosmaryn-open-data", domain: "CC BY 4.0 3,298 部公版神秘學／占星／卡巴拉／易經古籍目錄與 10 萬筆人類圖出生統計資料集", camp: "西方占星與身心", books: ["Public Domain Esoteric Library (3,298)", "Human Design 100k Birth Frequencies"] },
  { repo: "mdnm/kaabalah", domain: "模組化 TypeScript 卡巴拉生命之樹・Gematria・西洋十二分度／歲運／地理占星與塔羅計算引擎", camp: "西方占星與身心", books: ["Tree of Life Correspondences", "Gematria", "Dodecatemoria & Firdaria"] },
  { repo: "roxyapi/astrology-api-benchmark", domain: "MIT 開放天文占星精度基準（231/231 行星位置對標 NASA JPL DE440 Horizons、USNO 與 HKO）", camp: "跨體系演算法", books: ["NASA JPL DE440 Benchmark", "Classical Ephemeris Verification"] },
  { repo: "DaviRain-Su/classic_system", domain: "儒釋道與《周易》六十四卦數位人文知識圖譜系統", camp: "東方古法", books: ["周易知識圖譜", "儒釋道典籍關聯"] },
  { repo: "wangshuo159/classical-chinese-text-research", domain: "中國古籍嚴謹文獻考據與《易經》宋明理學原典校勘代理技能", camp: "東方古法", books: ["古籍校勘學", "易經原典考據"] },
  { repo: "Linden-TR/ziwei-doushu-skill", domain: "紫微斗數四派（三合・飛星・河洛・欽天四化）跨流派驗證技能", camp: "東方古法", books: ["三合派", "飛星派", "河洛紫微", "欽天四化"] },
  { repo: "ziweiknows/ziwei-chat", domain: "確定性紫微命盤事實可追溯 RAG 對話代理架構", camp: "東方古法", books: ["確定性命盤事實溯源", "紫微斗數 RAG"] },
  { repo: "NewosmosLiu/shijing-reader", domain: "《詩經》305 篇離線章句注析與全文檢索語料庫（姓名學詩詞典故對照）", camp: "東方古法", books: ["詩經 305 篇注析"] },
  // v9.99 Newly Researched Cross-Tradition Dialectics, Ephemeris WASM & Multi-System Skills
  { repo: "TheCrazyAnt/bazi-ziwei", domain: "八字×紫微零依賴排盤引擎與「定結構→回測驗運→看淨收益→說出分歧」可執行分析方法論 Skill", camp: "跨體系演算法", books: ["八字紫微雙盤對齊", "淨收益與分歧揭露方法論"] },
  { repo: "Unforced-Dev/open-human-design", domain: "MIT 授權 NatalEngine 人類圖・基因天命・西洋與吠陀星盤精算與 64 閘門基準驗證", camp: "西方占星與身心", books: ["Human Design 64-Gate Canonical Wheel", "NatalEngine Reference Charts"] },
  { repo: "singkitlee/vedic-astro-pyjhora-skill", domain: "PyJHora 驅動之印度吠陀占星高階排盤與代理技能 v5 架構", camp: "北歐與印度古占", books: ["PyJHora Vedic Computation", "Vedic Agent Skill Architecture"] },
  { repo: "astroahava/astro-sweph", domain: "高精度 Swiss Ephemeris WebAssembly 專業天文星曆計算庫", camp: "西方占星與身心", books: ["Swiss Ephemeris WASM", "High-Precision Planetary Longitudes"] },
  { repo: "master12coder/daiv-ai", domain: "Swiss Ephemeris 印度吠陀占星確定性計算與結構化詮釋引擎", camp: "北歐與印度古占", books: ["Swiss Ephemeris Jyotish", "Structured Vedic Interpretation"] },
  { repo: "OTH-RCODE-SPACE/origincalcu", domain: "跨體系出生座標統合運算引擎（人類圖・基因天命・星盤變數）", camp: "跨體系演算法", books: ["Multi-Tradition Coordinate Mapping", "Human Design & Gene Keys Variables"] },
  // 2026-12-28 Live-Verified Kanripo Four-Treasury Canons & Multi-Tradition High-Star Repos
  { repo: "kanripo/KR3g0051", domain: "Kanripo 四庫術數原典：《欽定協紀辨方書》（清・擇吉建除與二十八宿方位總綱）", camp: "東方古法", books: ["欽定協紀辨方書"] },
  { repo: "kanripo/KR3g0048", domain: "Kanripo 四庫術數原典：《遁甲演義》（明・程道生・含煙波釣叟賦）", camp: "東方古法", books: ["遁甲演義", "煙波釣叟賦"] },
  { repo: "kanripo/KR3g0031", domain: "Kanripo 四庫術數原典：《六壬大全》（清・含畢法賦）", camp: "東方古法", books: ["六壬大全", "畢法賦"] },
  { repo: "kanripo/KR3g0041", domain: "Kanripo 四庫術數原典：《星學大成》（明・萬民英・七政四餘）", camp: "東方古法", books: ["星學大成", "七政四餘"] },
  { repo: "kanripo/KR3g0030", domain: "Kanripo 四庫術數原典：《京氏易傳》（漢・京房・八宮飛伏世應納甲）", camp: "東方古法", books: ["京氏易傳", "京房納甲"] },
  { repo: "kanripo/KR3g0024", domain: "Kanripo 四庫術數原典：《天玉經》（唐・楊筠松・江東江西與南北三卦玄空理氣）", camp: "東方古法", books: ["天玉經"] },
  { repo: "kanripo/KR3g0021", domain: "Kanripo 四庫術數原典：《撼龍經》（唐・楊筠松・九星形勢與山龍理氣）", camp: "東方古法", books: ["撼龍經"] },
  { repo: "kanripo/KR3g0029", domain: "Kanripo 四庫術數原典：《焦氏易林》（漢・焦延壽・六十四卦變占韻語）", camp: "東方古法", books: ["焦氏易林"] },
  { repo: "youngzs/xuanxue", domain: "玄學・奇門遁甲・八卦與中醫古書 Markdown 結構化檢索典籍庫", camp: "東方古法", books: ["奇門遁甲古籍", "八卦與中醫原典"] },
  { repo: "stanGSA/ZhiMing", domain: "事實可核驗多代理命理諮詢與確定性排盤逐項校驗 MCP Server", camp: "跨體系演算法", books: ["確定性逐項事實驗證", "多術數 MCP"] },
  { repo: "weizeW/mingli-skills", domain: "五大命理體系（紫微・八字・六爻・印占・奇門）工程化 Skill 系統", camp: "跨體系演算法", books: ["紫微八字六爻印占奇門"] },
  { repo: "strawberrynine/ZiWeiDouShu-Master", domain: "希夷古籍融合天紀之紫微四化格局與流年流月實盤分析", camp: "東方古法", books: ["紫微斗數全書", "天紀紫微"] },
  { repo: "CNWU16/vedic-astro-skills", domain: "印度吠陀占星 Jyotish 排盤與深度分析開源工具套件（★1,087）", camp: "北歐與印度古占", books: ["Brihat Parashara Hora Shastra", "Shadbala", "Ashtakavarga"] },
  { repo: "VedAstro/VedAstro", domain: "非營利開源吠陀占星古典格局、Dasha 與 Muhurtha 計算平台（★705）", camp: "北歐與印度古占", books: ["BPHS Classical Yogas", "Muhurtha", "Ashtakavarga"] },
  { repo: "flatangle/flatlib", domain: "古典傳統占星開源函式庫（Essential Dignities・Almuten・Antiscia・Planetary Joys）", camp: "西方占星與身心", books: ["Tetrabiblos", "Christian Astrology", "Antiscia & Planetary Joys"] },
  { repo: "CruiserOne/Astrolog", domain: "經典開源天文占星計算核心 Astrolog 8.00（多傳統星曆與相位系統）", camp: "西方占星與身心", books: ["Astrolog 8.00 Ephemeris", "Western & Sidereal Traditions"] },
  { repo: "jyotisham/jyotisha", domain: "印度天文曆法與 Panchanga 節日／星宿開源計算套件", camp: "北歐與印度古占", books: ["Drik Panchanga", "Nakshatra & Tithi"] },
  // 2026-12-28 Live-Verified Computational Kabbalah, Tree of Life & Gematria Repositories
  { repo: "timhwang/remez", domain: "拉馬克《石榴園》第三十門計算卡巴拉工具集（Tzeruf／Temurah／Gematria 九制／Notarikon／72 聖名三字母矩陣）", camp: "西方占星與身心", books: ["Pardes Rimmonim Gate 30", "Hebrew Gematria & Temurah", "Shem HaMephorash 72"] },
  { repo: "timhwang/drash", domain: "可驗證卡巴拉典籍推演與計算語義檢核框架", camp: "西方占星與身心", books: ["Kabbalah Exegesis Verification"] },
  { repo: "electricmechanism/sefer-yetzirah-kabbalah-semantic-analysis", domain: "《創造之書》10 質點 × 22 希伯來字母加權有向圖與語義活躍度分析", camp: "西方占星與身心", books: ["Sefer Yetzirah Graph Semantics"] },
  { repo: "ctrlaltjakub/Toth-Tarot-Handbook", domain: "托特塔羅 × 卡巴拉生命之樹 × 占星交叉連結開源百科", camp: "西方占星與身心", books: ["Thoth Tarot", "Tree of Life Correspondences"] },
  { repo: "occultschool/western-occult-texts-zh", domain: "西方神秘學與卡巴拉典籍繁簡中文開源譯庫（CC BY）", camp: "西方占星與身心", books: ["Western Esoteric Classics ZH"] },
  { repo: "gadicc/magickly", domain: "TypeScript 赫密士卡巴拉、生命之樹與數秘工具函式庫", camp: "西方占星與身心", books: ["Hermetic Qabalah TS"] },
  { repo: "dlascelles/Arithmos", domain: "多制 Gematria 數秘計算與大型文本共振掃描工具", camp: "西方占星與身心", books: ["Multi-Cipher Gematria"] },
  { repo: "cursedhelm/Sefirot", domain: "卡巴拉十質點結構化推理與生命之樹思維鏈模型", camp: "西方占星與身心", books: ["Ten Sephiroth Structured Reasoning"] },
  { repo: "fayerman-source/72-luminous-names", domain: "卡巴拉七十二聖名（Shem HaMephorash）靜心與冥想典籍庫", camp: "西方占星與身心", books: ["72 Names of God"] },
  // 2026-12-28 Live-Verified Vedic Panchanga/Tarabala, Human Design & Cross-Tradition Repositories
  { repo: "kunjara/jyotish", domain: "印度吠陀占星開源計算函式庫（Tarabala・Chandrabala・Panchanga・Ashtakavarga）", camp: "北歐與印度古占", books: ["Muhurtha Chintamani", "BPHS", "Tarabala & Chandrabala"] },
  { repo: "SanjayPrabhakaran/srijagannatha-panchanga", domain: "古典印度 Panchanga 曆法・Tarabala 九宿擇時與 Hora 行星值時計算工具", camp: "北歐與印度古占", books: ["Sri Jagannatha Panchanga", "Planetary Hora"] },
  { repo: "PtPrashantTripathi/VedicJyotish", domain: "TypeScript 印度吠陀本命盤、月宿四足與流年預測應用", camp: "北歐與印度古占", books: ["Nakshatra Pada", "Vimshottari Dasha"] },
  { repo: "VicharaVandana/jyotishyamitra", domain: "Python 印度占星結構化星力與月宿資料運算套件", camp: "北歐與印度古占", books: ["Jyotish Shadbala & Nakshatra"] },
  { repo: "aryaminus/astro", domain: "跨體系占星 MCP Server 與 Agent Skill（西洋・印度吠陀・中華八字合參）", camp: "跨體系演算法", books: ["Western × Vedic × BaZi MCP"] },
  { repo: "mengke-wang/human-design-reader", domain: "確定性人類圖排盤與出生時間敏感度邊界檢核 Skill（職涯・創業・關係）", camp: "西方占星與身心", books: ["Human Design Time-Sensitivity Audit", "12 Profiles"] },
  { repo: "ProsperousHeart/HumanDesign", domain: "開源人類圖 BodyGraph 學習與角色通道解析工具", camp: "西方占星與身心", books: ["Human Design BodyGraph Guide"] },
  { repo: "MicFell/human_design_engine", domain: "人類圖單盤、雙人合盤與 Penta 團隊動力運算引擎", camp: "西方占星與身心", books: ["Human Design Single, Composite & Penta"] },
  { repo: "geodetheseeker/human-design-py", domain: "高精度 Python 人類圖 BodyGraph 與迴路系統計算器", camp: "西方占星與身心", books: ["Human Design Circuitry"] },
  { repo: "evoluteur/motivational-numerology", domain: "經典開源畢達哥拉斯生命靈數藍圖與天賦剖析工具", camp: "西方占星與身心", books: ["Pythagorean Numerology Blueprint"] },
  { repo: "Nhat-Nguyet/nhatnguyet-lunar-ziwei-bazi-numerology", domain: "跨體系天文曆法・紫微・八字・周易・風水與靈數 TypeScript／Python 引擎", camp: "跨體系演算法", books: ["Lunisolar, ZiWei, BaZi & I Ching"] },
  { repo: "shizhilya/yuan", domain: "Yuan（元）統一六大命理體系 Agent Skill 運算框架（★228）", camp: "跨體系演算法", books: ["Six-System Unified Metaphysics Skill"] },
  // 2027-01 Live-Verified High-Star Metaphysics, Life K-Line, Destiny Matrix & Everyday Reading Repos
  { repo: "AhmadHassan-BTed/SoulMatrix", domain: "Destiny Matrix 22 大阿爾克那靈魂藍圖與雙人合盤白話劇本", camp: "西方占星與身心", books: ["Destiny Matrix 22 Arcana", "Dual-DOB Compatibility Scripts"] },
  { repo: "curionox/lifekline", domain: "人生 K 線八字大運流年視覺化與生活化波段敘事", camp: "東方古法", books: ["人生 K 線", "八字大運波段"] },
  { repo: "miounet11/life-kline", domain: "開源八字人生 K 線與節奏隱喻解析", camp: "東方古法", books: ["人生 K 線", "八字流年節奏"] },
  { repo: "daman-ovo-0404/tarot-skill", domain: "78 張偉特塔羅畫面觀察法、六牌陣與牌間互動白話體系", camp: "西方占星與身心", books: ["Rider-Waite-Smith 78 Cards", "Visual Observation & Pair Spreads"] },
  { repo: "Horace-Maxwell/Horosa-Windows", domain: "跨系統玄學術數桌面工作站（Windows）", camp: "跨體系演算法", books: ["多脈術數統合工作台"] },
  { repo: "Horace-Maxwell/Horosa-MacOS", domain: "macOS 全能術數工作站與多脈合參", camp: "跨體系演算法", books: ["多脈術數統合工作台"] },
  { repo: "ayushman1024/ASTROLOGY-BOOKS-DATABASE", domain: "古典與現代占星文獻暨實盤研究語料庫", camp: "西方占星與身心", books: ["Astrology Classics & Chart Research"] },
  { repo: "xuemian168/bazi-skill", domain: "八字紫微真太陽時排盤、古籍逐字核驗與合盤擇吉", camp: "東方古法", books: ["子平真詮", "紫微斗數", "真太陽時與古籍核驗"] },
  { repo: "Seanding1998/liuyao-frv", domain: "六爻納甲筮法實戰問事與規則分層", camp: "東方古法", books: ["卜筮正宗", "增刪卜易", "六爻規則分層"] },
  { repo: "shubhaviatiningsih-byte/fortune-liuyao-skill", domain: "先排盤→再核盤→白話斷事之六爻生活案例工作流", camp: "東方古法", books: ["文王納甲", "六爻白話實戰案例"] },
  { repo: "songgoldenwind-crypto/liuyao-skills", domain: "跨平台六爻納甲問事與動變應期白話解讀", camp: "東方古法", books: ["京房納甲", "動變應期"] },
  { repo: "BruceLanLan/xuanxue-book", domain: "古籍考證與生活紀實敘事視角", camp: "東方古法", books: ["中國古代術數考證", "紀實敘事"] },
  { repo: "Ficere/tianji", domain: "中西合璧八字五行、稱骨、紫微、星座、三才五格與合盤", camp: "跨體系演算法", books: ["八字五行", "袁天罡稱骨", "三才五格", "合盤評分"] },
  { repo: "superzhang21/metaphysics-steward", domain: "八字、風水、擇日日常管家化決策方法論", camp: "東方古法", books: ["八字", "風水", "擇日日常應用"] },
  { repo: "RedSC1/opendestiny-flutter", domain: "中立嚴謹排盤基座與可驗證檔案架構", camp: "跨體系演算法", books: ["紫微斗數", "四柱八字中立基座"] },
];

const DISCOVERY_TOPICS = [
  { topic: "東方八字紫微", query: "ziwei OR bazi OR 八字 OR 紫微斗数" },
  { topic: "周易六爻奇門", query: "iching OR liuyao OR qimen OR 奇门遁甲" },
  { topic: "西洋與印度占星", query: "ephemeris astrology OR jyotish vedic" },
  { topic: "偉特塔羅與卡巴拉", query: "rider-waite tarot dataset OR tarot meanings json" },
  { topic: "紫微評測與流派基準", query: "ziwei-bench OR ziwei benchmark OR 紫微斗數流派" },
  { topic: "六爻納甲規則表", query: "najia liuyao rules OR 納甲六爻" },
  { topic: "Kanripo 術數古籍", query: "org:kanripo KR3g" },
];

let cachedGhToken = process.env.GITHUB_TOKEN || "";
if (!cachedGhToken && MODE === "sync") {
  try {
    cachedGhToken = execSync("gh auth token", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    cachedGhToken = "";
  }
}

function ghHeaders() {
  const headers = {
    "User-Agent": "mingli-studio-kb-sync",
    Accept: "application/vnd.github+json",
  };
  if (cachedGhToken) {
    headers.Authorization = `Bearer ${cachedGhToken}`;
  }
  return headers;
}

const EMOJI_STRIP_RE =
  /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1FAFF}\u26A0\u26A1\u2702-\u2705\u2728\u274C\u274E\u2753-\u2755\u2757\u2764\u2B50\u2B55\u23F0-\u23F3\uFE0F]/gu;

function sanitizeRepoDescription(raw, maxLen) {
  return String(raw || "")
    .replace(EMOJI_STRIP_RE, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

async function fetchRepoMetadata(entry) {
  const url = `https://api.github.com/repos/${entry.repo}`;
  try {
    const res = await fetch(url, { headers: ghHeaders() });
    if (!res.ok) {
      return { ...entry, status: res.status, stars: 0, pushedAt: "", license: "", description: "", live: false };
    }
    const json = await res.json();
    return {
      ...entry,
      status: 200,
      stars: Number(json.stargazers_count || 0),
      pushedAt: String(json.pushed_at || "").slice(0, 10),
      license: String(json.license?.spdx_id || "Custom"),
      language: String(json.language || "Multi"),
      description: sanitizeRepoDescription(json.description, 160),
      htmlUrl: String(json.html_url || `https://github.com/${entry.repo}`),
      live: true,
    };
  } catch (err) {
    return { ...entry, status: 0, stars: 0, pushedAt: "", license: "", description: String(err), live: false };
  }
}

const NOISE_REPO_RE =
  /(dictatorship|censorship|politics|political|firewall|\bgfw\b|antifa|propaganda|vpn|proxy|leetcode|crack|keygen|awesome-china|china-dictatorship)/i;

async function discoverFreshRepos(curatedSet) {
  const discovered = [];
  const seen = new Set(Array.from(curatedSet, (r) => r.toLowerCase()));
  const relevanceRe =
    /(bazi|ziwei|iztro|iching|i-ching|liuyao|najia|qimen|daliuren|astrolog|ephemeris|jyotish|vedic|tarot|futhark|runes|kabbalah|mingli|human.?design|benchmark|kanripo|kr3g|八字|紫微|易經|易经|奇門|奇门|六爻|六壬|納甲|纳甲|三命|通會|通会|占星|命理|玄學|玄学|塔羅|塔罗|風水|风水)/;
  const ingestItems = (items, topic) => {
    for (const r of items || []) {
      if (!r.full_name) continue;
      const normalizedName = r.full_name.toLowerCase();
      if (seen.has(normalizedName)) continue;
      const hay = `${r.full_name} ${r.description || ""}`.toLowerCase();
      if (NOISE_REPO_RE.test(hay)) continue;
      if (!relevanceRe.test(hay)) continue;
      seen.add(normalizedName);
      discovered.push({
        repo: r.full_name,
        topic,
        stars: Number(r.stargazers_count || 0),
        pushedAt: String(r.pushed_at || "").slice(0, 10),
        language: String(r.language || "Multi"),
        description: sanitizeRepoDescription(r.description, 140),
        htmlUrl: String(r.html_url || `https://github.com/${r.full_name}`),
      });
    }
  };
  for (const t of DISCOVERY_TOPICS) {
    for (const sort of ["stars", "updated"]) {
      try {
        const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(t.query)}&sort=${sort}&order=desc&per_page=10`;
        const res = await fetch(url, { headers: ghHeaders() });
        if (!res.ok) continue;
        const json = await res.json();
        ingestItems(json.items, t.topic);
      } catch {
        // keep resilient under rate limits
      }
    }
  }
  const byStars = [...discovered].sort((a, b) => b.stars - a.stars);
  const starHead = byStars.slice(0, 12);
  const starHeadSet = new Set(starHead.map((r) => r.repo.toLowerCase()));
  const recentTail = [...discovered]
    .filter((r) => !starHeadSet.has(r.repo.toLowerCase()))
    .sort((a, b) => String(b.pushedAt).localeCompare(String(a.pushedAt)))
    .slice(0, 8);
  return [...starHead, ...recentTail];
}

/** Static-safe audit of every local classical canon file (counts exported entries cleanly) */
async function auditLocalDatabases() {
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".ts") && !f.endsWith(".generated.ts"))
    .sort();

  const fileStats = files.map((file) => {
    const full = path.join(DATA_DIR, file);
    const content = fs.readFileSync(full, "utf8");
    const bytes = Buffer.byteLength(content, "utf8");
    const lines = content.split("\n").length;
    return { file, bytes, lines };
  });

  // Verify core classical canon files exist and are non-trivial
  const requiredCanons = [
    "baziQiongtongDitiansuiDB.ts",
    "sanmingRishi120DB.ts",
    "ziweiClassicsCanonDB.ts",
    "ziweiSiHuaFeiXingDB.ts",
    "ziweiSynthesisDB.ts",
    "ziweiSixDomainsDB.ts",
    "ziweiSixDomainsCanonDB.ts",
    "ziwei83PatternsDB.ts",
    "almanacDailyGodsDB.ts",
    "ziweiTwelvePalacesDB.ts",
    "baziShenShaCanonDB.ts",
    "astroClassicsCanonDB.ts",
    "astroDignitySectDB.ts",
    "astroLotsAndHousesDB.ts",
    "ichingTransformDB.ts",
    "humanDesignBridgingDB.ts",
    "qimen81PatternsDB.ts",
    "qimenCanonDeepDB.ts",
    "fengShuiXuanKongDB.ts",
    "ichingClassicsCanonDB.ts",
    "iching384YaoCiDB.ts",
    "ichingTenWingsDB.ts",
    "daliurenCanonDB.ts",
    "vedicDasha9DB.ts",
    "geneKeys64DB.ts",
    "baziClassicalDeepDB.ts",
    "baziSixtyJiazi.ts",
    "daoistMetaphysicsDB.ts",
    "iching64Hexagrams.ts",
    "ziweiStarsDB.ts",
    "tarot78DB.ts",
    "tarotVisualJungDB.ts",
    "tarotPictorialInteractionDB.ts",
    "kabbalahTreeDB.ts",
    "kangxiAnd81DB.ts",
    "nameologyDeepDB.ts",
    "fengShuiAndCyclesDB.ts",
    "wuxingDeepDB.ts",
    "baziTwelveStagesDB.ts",
    "vedicPanchangDB.ts",
    "vernacularNarrativeDB.ts",
    "compatibilityNarrativeDB.ts",
  ];

  const missing = requiredCanons.filter((f) => !fs.existsSync(path.join(DATA_DIR, f)));
  if (missing.length > 0) {
    throw new Error(`Missing required classical canon DB files: ${missing.join(", ")}`);
  }

  // Exact structural checks on the 3 new classical canon books
  const qtTxt = fs.readFileSync(path.join(DATA_DIR, "baziQiongtongDitiansuiDB.ts"), "utf8");
  const qtRows = (qtTxt.match(/^\s*\["[甲乙丙丁戊己庚辛壬癸]",\s*"[寅卯辰巳午未申酉戌亥子丑]"/gm) || []).length;
  if (qtRows !== 120) {
    throw new Error(`Expected 120 Qiongtong rows in baziQiongtongDitiansuiDB.ts, found ${qtRows}`);
  }

  const zwTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiClassicsCanonDB.ts"), "utf8");
  const zwCount = (zwTxt.match(/id:\s*"zw-/g) || []).length;
  if (zwCount < 36) {
    throw new Error(`Expected >= 36 ZiWei classical verse entries, found ${zwCount}`);
  }

  const zwFlyTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiSiHuaFeiXingDB.ts"), "utf8");
  const zwFlyCount = (zwFlyTxt.match(/^\s*\["化[祿權科忌]",\s*"[^"]+"/gm) || []).length;
  if (zwFlyCount !== 48) {
    throw new Error(`Expected 48 ZiWei Flying-Star SiHua entries, found ${zwFlyCount}`);
  }

  const ssTxt = fs.readFileSync(path.join(DATA_DIR, "baziShenShaCanonDB.ts"), "utf8");
  const ssCount = (ssTxt.match(/^\s*"(吉神|中性動能|煞星磨練)",/gm) || []).length;
  if (ssCount !== 68) {
    throw new Error(`Expected 68 BaZi classical ShenSha entries, found ${ssCount}`);
  }

  const asTxt = fs.readFileSync(path.join(DATA_DIR, "astroClassicsCanonDB.ts"), "utf8");
  const decanCount = (asTxt.match(/^\s*\["[A-Z][a-z]+",\s*"[^"]+座",\s*[123],/gm) || []).length;
  const starCount = (asTxt.match(/longitudeDeg:\s*\d+/g) || []).length;
  if (decanCount !== 36 || starCount !== 15) {
    throw new Error(`Expected 36 Decans & 15 Fixed Stars, found ${decanCount} / ${starCount}`);
  }

  const qmTxt = fs.readFileSync(path.join(DATA_DIR, "qimen81PatternsDB.ts"), "utf8");
  const qmCount = (qmTxt.match(/^\s*\["[戊乙丙丁己庚辛壬癸]",\s*"[戊乙丙丁己庚辛壬癸]"/gm) || []).length;
  if (qmCount !== 81) {
    throw new Error(`Expected 81 Qimen stem patterns, found ${qmCount}`);
  }

  const fsXkTxt = fs.readFileSync(path.join(DATA_DIR, "fengShuiXuanKongDB.ts"), "utf8");
  const p9Mountains = (fsXkTxt.match(/^\s*mountain:\s*"[壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥]",$/gm) || []).length;
  if (p9Mountains !== 24) {
    throw new Error(`Expected 24 Period-9 Xuan Kong mountains in fengShuiXuanKongDB.ts, found ${p9Mountains}`);
  }

  const icTxt = fs.readFileSync(path.join(DATA_DIR, "ichingClassicsCanonDB.ts"), "utf8");
  const daxiangCount = (icTxt.match(/^\s*\d+:\s*\{\s*name:/gm) || []).length;
  const zengshanCount = (icTxt.match(/id:\s*"zs-/g) || []).length;
  if (daxiangCount !== 64 || zengshanCount !== 16) {
    throw new Error(`Expected 64 Daxiang & 16 Zengshan rules, found ${daxiangCount} / ${zengshanCount}`);
  }

  const yaoTxt = fs.readFileSync(path.join(DATA_DIR, "iching384YaoCiDB.ts"), "utf8");
  const xxCount = (yaoTxt.match(/xiaoXiang:\s*"/g) || []).length;
  if (xxCount < 384) {
    throw new Error(`Expected >= 384 XiaoXiang entries in iching384YaoCiDB.ts, found ${xxCount}`);
  }

  const gkTxt = fs.readFileSync(path.join(DATA_DIR, "geneKeys64DB.ts"), "utf8");
  const gkCount = (gkTxt.match(/^\s*\[\d+,\s*"[^"]+",/gm) || []).length;
  if (gkCount !== 64) {
    throw new Error(`Expected 64 Gene Keys, found ${gkCount}`);
  }

  const smTxt = fs.readFileSync(path.join(DATA_DIR, "sanmingRishi120DB.ts"), "utf8");
  const smCount = (smTxt.match(/^\s*\["[甲乙丙丁戊己庚辛壬癸]",\s*"[子丑寅卯辰巳午未申酉戌亥]"/gm) || []).length;
  if (smCount !== 120) {
    throw new Error(`Expected 120 Sanming Rishi entries, found ${smCount}`);
  }

  const dlrTxt = fs.readFileSync(path.join(DATA_DIR, "daliurenCanonDB.ts"), "utf8");
  const dlrGenerals = (dlrTxt.match(/shortName:\s*"/g) || []).length;
  const dlrMethods = (dlrTxt.match(/id:\s*"dlr-/g) || []).length;
  if (dlrGenerals !== 12 || dlrMethods !== 9) {
    throw new Error(`Expected 12 DaLiuRen generals & 9 methods, found ${dlrGenerals} / ${dlrMethods}`);
  }

  const vdTxt = fs.readFileSync(path.join(DATA_DIR, "vedicDasha9DB.ts"), "utf8");
  const vdCount = (vdTxt.match(/sanskrit:\s*"/g) || []).length;
  if (vdCount !== 9) {
    throw new Error(`Expected 9 Vimshottari Dasha planets, found ${vdCount}`);
  }

  const vpTxt = fs.readFileSync(path.join(DATA_DIR, "vedicPanchangDB.ts"), "utf8");
  const tithiCount = (vpTxt.match(/^\s*\{\s*index:\s*\d+,\s*paksha:\s*"/gm) || []).length;
  const yogaCount = (vpTxt.match(/^\s*\{\s*index:\s*\d+,\s*sanskrit:\s*"[^"]+",\s*nameZh:\s*"[^"]+",\s*quality:\s*"/gm) || []).length;
  const d9Count = (vpTxt.match(/^\s*\{\s*signIndex:\s*\d+,/gm) || []).length;
  if (tithiCount !== 30 || yogaCount !== 27 || d9Count !== 12) {
    throw new Error(`Expected 30 Tithis, 27 Yogas & 12 D9 Navamshas, found ${tithiCount}/${yogaCount}/${d9Count}`);
  }

  const lsTxt = fs.readFileSync(path.join(DATA_DIR, "baziTwelveStagesDB.ts"), "utf8");
  const lsCount = (lsTxt.match(/stage:\s*"/g) || []).length;
  if (lsCount !== 12) {
    throw new Error(`Expected 12 BaZi Life Stages, found ${lsCount}`);
  }

  // Exact structural check on the 78-card Rider-Waite-Smith Tarot database
  const tarotTxt = fs.readFileSync(path.join(DATA_DIR, "tarot78DB.ts"), "utf8");
  const tarotMajorCount = (tarotTxt.match(/id:\s*"major-\d+"/g) || []).length;
  const tarotMinorEssenceCount = (tarotTxt.match(/essence:\s*"/g) || []).length;
  const tarotMajorEssenceCount = (tarotTxt.match(/classicalEssence:\s*"/g) || []).length;
  const tarotTotalCount = tarotMajorCount + tarotMinorEssenceCount;
  if (tarotMajorCount !== 22 || tarotMinorEssenceCount !== 56 || tarotMajorEssenceCount !== 22) {
    throw new Error(
      `Expected 22 Major + 56 bespoke Minor Tarot cards with classicalEssence in tarot78DB.ts, found major=${tarotMajorCount} (essence=${tarotMajorEssenceCount}), minor=${tarotMinorEssenceCount}`,
    );
  }

  // v12.82-v12.86 expanded classical DB structural audits
  const zpTxt = fs.readFileSync(path.join(DATA_DIR, "baziZipingShenfengCanonDB.ts"), "utf8");
  const zpCount = (zpTxt.match(/ruleId:\s*"ZPZQ-\d+"/g) || []).length;
  const sfCount = (zpTxt.match(/ruleId:\s*"SFTK-\d+"/g) || []).length;
  if (zpCount !== 18 || sfCount !== 10) {
    throw new Error(`Expected 18 Ziping + 10 Shenfeng canons, found ${zpCount}/${sfCount}`);
  }

  const helTxt = fs.readFileSync(path.join(DATA_DIR, "astroHellenisticCanonDB.ts"), "utf8");
  const lotCount = (helTxt.match(/code:\s*"LOT-\d+"/g) || []).length;
  const royalStarCount = (helTxt.match(/code:\s*"STAR-\d+"/g) || []).length;
  if (lotCount !== 12 || royalStarCount !== 12) {
    throw new Error(`Expected 12 Hermetic Lots + 12 Classical Fixed Stars, found ${lotCount}/${royalStarCount}`);
  }

  const zwDualTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiDualStar24DB.ts"), "utf8");
  const zwDualCount = (zwDualTxt.match(/ruleId:\s*"ZWDS-\d+"/g) || []).length;
  if (zwDualCount !== 24) {
    throw new Error(`Expected 24 Ziwei Dual-Star Pairs, found ${zwDualCount}`);
  }

  const vyTxt = fs.readFileSync(path.join(DATA_DIR, "vedicClassicalYogasDB.ts"), "utf8");
  const vy22Count = (vyTxt.match(/ruleId:\s*"JYOGA-\d+"/g) || []).length;
  if (vy22Count !== 22) {
    throw new Error(`Expected 22 Vedic BPHS Classical Yogas, found ${vy22Count}`);
  }

  const zzTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiSixtyStarSystemsDB.ts"), "utf8");
  const zzPairCount = (zzTxt.match(/branches:\s*\["[^"]+",\s*"[^"]+"\]/g) || []).length;
  if (zzPairCount < 30) {
    throw new Error(`Expected >= 30 Zhongzhou branch pairs (>=60 star systems), found ${zzPairCount}`);
  }

  const mpTxt = fs.readFileSync(path.join(DATA_DIR, "baziMangpaiZuogongCanonDB.ts"), "utf8");
  const mpCount = (mpTxt.match(/ruleId:\s*"MPZG-\d+"/g) || []).length;
  const yhCount = (mpTxt.match(/ruleId:\s*"YHZP-\d+"/g) || []).length;
  if (mpCount !== 5 || yhCount !== 12) {
    throw new Error(`Expected 5 Mangpai Zuogong + 12 Yuanhai/Qianli verses, found ${mpCount}/${yhCount}`);
  }

  const dlTxt = fs.readFileSync(path.join(DATA_DIR, "astroDorotheusLillyCanonDB.ts"), "utf8");
  const doroCount = (dlTxt.match(/ruleId:\s*"DORO-\d+"/g) || []).length;
  const lillyCount = (dlTxt.match(/ruleId:\s*"LILLY-\d+"/g) || []).length;
  const bonattiCount = (dlTxt.match(/ruleId:\s*"BONATTI-\d+"/g) || []).length;
  if (doroCount !== 4 || lillyCount !== 12 || bonattiCount !== 6) {
    throw new Error(`Expected 4 Dorotheus + 12 Lilly + 6 Bonatti records, found ${doroCount}/${lillyCount}/${bonattiCount}`);
  }

  const jmTxt = fs.readFileSync(path.join(DATA_DIR, "vedicJaiminiKarakasDB.ts"), "utf8");
  const jmRoleCount = (jmTxt.match(/ruleId:\s*"JAIMINI-\d+"/g) || []).length;
  const akCount = (jmTxt.match(/ruleId:\s*"AK-[A-Z]+"/g) || []).length;
  if (jmRoleCount !== 7 || akCount !== 7) {
    throw new Error(`Expected 7 Jaimini Karakas + 7 AK lessons, found ${jmRoleCount}/${akCount}`);
  }

  const hjcTxt = fs.readFileSync(path.join(DATA_DIR, "ichingHuangjinceYilinDB.ts"), "utf8");
  const hjcCount = (hjcTxt.match(/ruleId:\s*"HJC-\d+"/g) || []).length;
  const yilinCount = (hjcTxt.match(/ruleId:\s*"YILIN-\d+"/g) || []).length;
  if (hjcCount !== 6 || yilinCount !== 64) {
    throw new Error(`Expected 6 Huangjince domains + 64 Yilin transitions, found ${hjcCount}/${yilinCount}`);
  }

  const xjTxt = fs.readFileSync(path.join(DATA_DIR, "fengShuiXiejiSanyaoDB.ts"), "utf8");
  const xjCount = (xjTxt.match(/ruleId:\s*"XIEJI-\d+"/g) || []).length;
  const syCount = (xjTxt.match(/ruleId:\s*"SANYAO-\d+"/g) || []).length;
  if (xjCount !== 12 || syCount !== 8) {
    throw new Error(`Expected 12 Xieji Jianchu + 8 Yangzhai Sanyao rules, found ${xjCount}/${syCount}`);
  }

  const qlzhTxt = fs.readFileSync(path.join(DATA_DIR, "baziQianliZaohuaCanonDB.ts"), "utf8");
  const qlCount = (qlzhTxt.match(/ruleId:\s*"QL-\d+"/g) || []).length;
  const zhCount = (qlzhTxt.match(/ruleId:\s*"ZH-\d+"/g) || []).length;
  if (qlCount !== 10 || zhCount !== 10) {
    throw new Error(`Expected 10 Qianli + 10 Zaohua canons, found ${qlCount}/${zhCount}`);
  }

  const twTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiTaiweiGusuiCanonDB.ts"), "utf8");
  const twCount = (twTxt.match(/ruleId:\s*"TW-\d+"/g) || []).length;
  if (twCount !== 20) {
    throw new Error(`Expected 20 Taiwei/Gusui canons, found ${twCount}`);
  }

  const vbTxt = fs.readFileSync(path.join(DATA_DIR, "astroValensBonattiCanonDB.ts"), "utf8");
  const vbCount = (vbTxt.match(/ruleId:\s*"VB-\d+"/g) || []).length;
  if (vbCount !== 18) {
    throw new Error(`Expected 18 Valens/Ptolemy/Bonatti canons, found ${vbCount}`);
  }

  const tpTxt = fs.readFileSync(path.join(DATA_DIR, "tarotThothPollackCanonDB.ts"), "utf8");
  const tpCount = (tpTxt.match(/ruleId:\s*"TP-\d+"/g) || []).length;
  if (tpCount !== 22) {
    throw new Error(`Expected 22 Thoth/Pollack Major Arcana canons, found ${tpCount}`);
  }

  const mhTxt = fs.readFileSync(path.join(DATA_DIR, "ichingMeihuaQianzaoduCanonDB.ts"), "utf8");
  const mhCount = (mhTxt.match(/ruleId:\s*"(?:MH|QZ)-\d+"/g) || []).length;
  if (mhCount !== 16) {
    throw new Error(`Expected 16 Meihua/Qianzaodu canons, found ${mhCount}`);
  }

  const lmTxt = fs.readFileSync(path.join(DATA_DIR, "baziLiangMangpaiModernDB.ts"), "utf8");
  const lmCount = (lmTxt.match(/id:\s*"lm-\d+"/g) || []).length;
  if (lmCount !== 20) {
    throw new Error(`Expected 20 Liang/Mangpai modern BaZi canons, found ${lmCount}`);
  }

  const qintianTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiQintianZihuaModernDB.ts"), "utf8");
  const qintianCount = (qintianTxt.match(/id:\s*"qt-\d+"/g) || []).length;
  if (qintianCount !== 20) {
    throw new Error(`Expected 20 Qintian/Zhongzhou modern ZiWei canons, found ${qintianCount}`);
  }

  const apTxt = fs.readFileSync(path.join(DATA_DIR, "astroModernPsychTransitDB.ts"), "utf8");
  const apCount = (apTxt.match(/id:\s*"ap-\d+"/g) || []).length;
  if (apCount !== 20) {
    throw new Error(`Expected 20 Modern Psych/Transit Astro canons, found ${apCount}`);
  }

  const tgwTxt = fs.readFileSync(path.join(DATA_DIR, "tarotModernGreerWenDB.ts"), "utf8");
  const tgwCount = (tgwTxt.match(/id:\s*"tgw-\d+"/g) || []).length;
  if (tgwCount !== 20) {
    throw new Error(`Expected 20 Modern Greer/Wen Tarot canons, found ${tgwCount}`);
  }

  const hdgTxt = fs.readFileSync(path.join(DATA_DIR, "humanDesignGeneKeysModernDB.ts"), "utf8");
  const hdgCount = (hdgTxt.match(/id:\s*"hdg-\d+"/g) || []).length;
  if (hdgCount !== 18) {
    throw new Error(`Expected 18 Modern HD/GeneKeys canons, found ${hdgCount}`);
  }

  const ftvTxt = fs.readFileSync(path.join(DATA_DIR, "fengShuiShenTakashimaVedicModernDB.ts"), "utf8");
  const ftvCount = (ftvTxt.match(/id:\s*"ftv-\d+"/g) || []).length;
  if (ftvCount !== 18) {
    throw new Error(`Expected 18 Modern Shen/Takashima/Vedic canons, found ${ftvCount}`);
  }

  const ljTxt = fs.readFileSync(path.join(DATA_DIR, "baziLanjiangYuzhaoCanonDB.ts"), "utf8");
  const ljCount = (ljTxt.match(/ruleId:\s*"(?:LJ|YZ)-\d+"/g) || []).length;
  if (ljCount !== 24) {
    throw new Error(`Expected 24 Lanjiang/Yuzhao BaZi canons, found ${ljCount}`);
  }

  const dzTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiDoushuGujiCanonDB.ts"), "utf8");
  const dzCount = (dzTxt.match(/ruleId:\s*"DZ-\d+"/g) || []).length;
  if (dzCount !== 20) {
    throw new Error(`Expected 20 Doushu Zhunsheng/Fawei ZiWei canons, found ${dzCount}`);
  }

  const zwPalTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiPalaceCanonDB.ts"), "utf8");
  const zwPalCount = (zwPalTxt.match(/palaceName:\s*"[^"]+"/g) || []).length;
  const zwStarBasisCount = (zwPalTxt.match(/starName:\s*"[^"]+"/g) || []).length;
  if (zwPalCount !== 12 || zwStarBasisCount !== 14) {
    throw new Error(`Expected 12 ZiWei palace canons & 14 star bases, found ${zwPalCount}/${zwStarBasisCount}`);
  }

  const zwSixCanonTxt = fs.readFileSync(path.join(DATA_DIR, "ziweiSixDomainsCanonDB.ts"), "utf8");
  const zwSixCanonCount = (zwSixCanonTxt.match(/domainKey:\s*"[^"]+"/g) || []).length;
  const zwSixMechCount = (zwSixCanonTxt.match(/mechanism:\s*"[^"]+"/g) || []).length;
  if (zwSixCanonCount !== 6 || zwSixMechCount !== 84) {
    throw new Error(`Expected 6 ZiWei six-domain canons & 84 star-domain deep profiles, found ${zwSixCanonCount}/${zwSixMechCount}`);
  }

  const zw83Txt = fs.readFileSync(path.join(DATA_DIR, "ziwei83PatternsDB.ts"), "utf8");
  const zw83Count = (zw83Txt.match(/p\("P\d+"/g) || []).length;
  if (zw83Count !== 83) {
    throw new Error(`Expected 83 ZiWei classical patterns, found ${zw83Count}`);
  }
  const almTxt = fs.readFileSync(path.join(DATA_DIR, "almanacDailyGodsDB.ts"), "utf8");
  const xiuCount = (almTxt.match(/fullName:\s*"[^"]+"/g) || []).length;
  if (xiuCount !== 28) {
    throw new Error(`Expected 28 Lunar Mansions in almanacDailyGodsDB, found ${xiuCount}`);
  }

  const fmTxt = fs.readFileSync(path.join(DATA_DIR, "astroFirmicusManiliusCanonDB.ts"), "utf8");
  const fmCount = (fmTxt.match(/ruleId:\s*"FM-\d+"/g) || []).length;
  if (fmCount !== 18) {
    throw new Error(`Expected 18 Firmicus/Ptolemy/Lilly Astro canons, found ${fmCount}`);
  }

  const bqTxt = fs.readFileSync(path.join(DATA_DIR, "baziTemporalHardRulesDB.ts"), "utf8");
  const bqCount = (bqTxt.match(/ruleId:\s*"BQA-[A-Z]\d+"/g) || []).length;
  if (bqCount !== 12) {
    throw new Error(`Expected 12 BaziQA temporal hard rules, found ${bqCount}`);
  }

  const qzTxt = fs.readFileSync(path.join(DATA_DIR, "qizhengSiyuCanonDB.ts"), "utf8");
  const qzCount = (qzTxt.match(/ruleId:\s*"QZ-[SR]\d+"/g) || []).length;
  if (qzCount !== 23) {
    throw new Error(`Expected 23 Qizheng Siyu canons, found ${qzCount}`);
  }

  const ygTxt = fs.readFileSync(path.join(DATA_DIR, "fengShuiYangGongCanonDB.ts"), "utf8");
  const ygCount = (ygTxt.match(/ruleId:\s*"YG-[DR]\d+"/g) || []).length;
  if (ygCount !== 21) {
    throw new Error(`Expected 21 Yang Gong FengShui canons, found ${ygCount}`);
  }

  const lyTxt = fs.readFileSync(path.join(DATA_DIR, "liuyaoNajiaCanonDB.ts"), "utf8");
  const lyCount = (lyTxt.match(/ruleId:\s*"LY-[YSR]\d+"/g) || []).length;
  if (lyCount !== 39) {
    throw new Error(`Expected 39 LiuYao NaJia canons, found ${lyCount}`);
  }

  const vdDivTxt = fs.readFileSync(path.join(DATA_DIR, "vedicDivisionalShadbalaDB.ts"), "utf8");
  const vdDivCount = (vdDivTxt.match(/ruleId:\s*"VD-[VB]\d+"/g) || []).length;
  if (vdDivCount !== 24) {
    throw new Error(`Expected 24 Vedic Divisional/Bhava canons, found ${vdDivCount}`);
  }

  const tcTxt = fs.readFileSync(path.join(DATA_DIR, "tarotCourtAndSpreadArchetypesDB.ts"), "utf8");
  const tcCount = (tcTxt.match(/ruleId:\s*"T[CD]-\d+"/g) || []).length;
  if (tcCount !== 28) {
    throw new Error(`Expected 28 Tarot Court/Elemental Dignity canons, found ${tcCount}`);
  }

  const bgTxt = fs.readFileSync(path.join(DATA_DIR, "baziGejuAndYongShenCasesDB.ts"), "utf8");
  const bgCount = (bgTxt.match(/ruleId:\s*"BG-[OS]\d+"/g) || []).length;
  if (bgCount !== 20) {
    throw new Error(`Expected 20 BaZi Orthodox/Special pattern canons, found ${bgCount}`);
  }

  const kbDeepTxt = fs.readFileSync(path.join(DATA_DIR, "kabbalahClassicsDeepDB.ts"), "utf8");
  const kbDeepCount = (kbDeepTxt.match(/ruleId:\s*"KB-[MQZ]\d+"/g) || []).length;
  if (kbDeepCount !== 30) {
    throw new Error(`Expected 30 Kabbalah deep classics (Ramak/Qliphoth/Zohar-Bahir), found ${kbDeepCount}`);
  }

  const vtTxt = fs.readFileSync(path.join(DATA_DIR, "vedicTarabalaMuhurthaDB.ts"), "utf8");
  const vtCount = (vtTxt.match(/ruleId:\s*"VT-[TCH]\d+"/g) || []).length;
  if (vtCount !== 28) {
    throw new Error(`Expected 28 Vedic Tarabala/Chandrabala/Hora canons, found ${vtCount}`);
  }

  const zrTxt = fs.readFileSync(path.join(DATA_DIR, "hellenisticZodiacalReleasingDB.ts"), "utf8");
  const zrCount = (zrTxt.match(/ruleId:\s*"ZR-[SC]\d+"/g) || []).length;
  if (zrCount !== 20) {
    throw new Error(`Expected 20 Hellenistic Zodiacal Releasing canons, found ${zrCount}`);
  }

  const hdLvTxt = fs.readFileSync(path.join(DATA_DIR, "humanDesignLinesAndVariablesDB.ts"), "utf8");
  const hdLvCount = (hdLvTxt.match(/ruleId:\s*"HD-[PCV]\d+"/g) || []).length;
  if (hdLvCount !== 27) {
    throw new Error(`Expected 27 Human Design Profiles/Circuitry/Variables canons, found ${hdLvCount}`);
  }

  const totalBytes = fileStats.reduce((s, f) => s + f.bytes, 0);
  const totalLines = fileStats.reduce((s, f) => s + f.lines, 0);

  return {
    checkedAt: new Date().toISOString(),
    dbFileCount: fileStats.length,
    totalBytes,
    totalLines,
    verifiedCanons: {
      qiongtong120: qtRows,
      sanmingRishi120: smCount,
      ditiansui10: 10,
      ziweiClassics: zwCount,
      ziweiFlyingSiHua48: zwFlyCount,
      baziShenSha24: ssCount,
      zodiacDecans: decanCount,
      behenianFixedStars: starCount,
      qimen81Patterns: qmCount,
      daliurenGenerals12: dlrGenerals,
      daliurenMethods9: dlrMethods,
      zhouyiDaxiang64: daxiangCount,
      zengshanRules16: zengshanCount,
      vedicDasha9: vdCount,
      vedicTithi30: tithiCount,
      vedicYoga27: yogaCount,
      vedicNavamsha12: d9Count,
      baziLifeStages12: lsCount,
      geneKeys64: gkCount,
      tarot78Cards: tarotTotalCount,
      zipingShenfeng28: zpCount + sfCount,
      hellenisticLotsStars24: lotCount + royalStarCount,
      ziweiDualStars24: zwDualCount,
      vedicYogas22: vy22Count,
      zhongzhouSystems72: zzPairCount * 2,
      mangpaiYuanhai17: mpCount + yhCount,
      dorotheusLillyBonatti22: doroCount + lillyCount + bonattiCount,
      jaiminiKarakas14: jmRoleCount + akCount,
      huangjinceYilin22: hjcCount + yilinCount,
      xiejiSanyao20: xjCount + syCount,
      qianliZaohua20: qlCount + zhCount,
      taiweiGusui20: twCount,
      valensBonatti18: vbCount,
      thothPollack22: tpCount,
      meihuaQianzaodu16: mhCount,
      liangMangpaiModern20: lmCount,
      qintianZihuaModern20: qintianCount,
      astroPsychModern20: apCount,
      tarotGreerWenModern20: tgwCount,
      hdGeneKeysModern18: hdgCount,
      shenTakashimaVedicModern18: ftvCount,
      lanjiangYuzhao24: ljCount,
      doushuGuji20: dzCount,
      firmicusManilius18: fmCount,
      baziqaTemporalRules12: bqCount,
      qizhengSiyu23: qzCount,
      yangGongFengShui21: ygCount,
      liuyaoNajia39: lyCount,
      vedicDivisionalBhava24: vdDivCount,
      tarotCourtDignity28: tcCount,
      baziGejuCases20: bgCount,
      kabbalahClassicsDeep30: kbDeepCount,
      vedicTarabalaMuhurtha28: vtCount,
      hellenisticZodiacalReleasing20: zrCount,
      hdProfilesCircuitry27: hdLvCount,
    },
    files: fileStats,
  };
}

function writeGeneratedTs(filename, headerComment, body) {
  const outPath = path.join(DATA_DIR, filename);
  const content = `/* eslint-disable */\n// AUTO-GENERATED BY scripts/sync-knowledge-db.mjs — DO NOT HAND-EDIT.\n// ${headerComment}\n\n${body}\n`;
  fs.writeFileSync(outPath, content, "utf8");
  console.log(`✓ Updated ${path.relative(ROOT, outPath)}`);
}

async function main() {
  console.log(`=== MingLi Studio Knowledge DB ${MODE === "audit" ? "Audit" : "GitHub Sync & Audit"} ===`);
  const audit = await auditLocalDatabases();
  console.log(
    `✓ Audited ${audit.dbFileCount} classical DB modules (${(audit.totalBytes / 1024).toFixed(1)} KB, ${audit.totalLines.toLocaleString()} lines).`,
  );
  console.log(
    `✓ Verified classical book counts: 窮通=${audit.verifiedCanons.qiongtong120}, 三命日時=${audit.verifiedCanons.sanmingRishi120}, 滴天髓=${audit.verifiedCanons.ditiansui10}, 八字神煞=${audit.verifiedCanons.baziShenSha24}, 紫微古賦=${audit.verifiedCanons.ziweiClassics}, 紫微飛星四化=${audit.verifiedCanons.ziweiFlyingSiHua48}, 奇門81格=${audit.verifiedCanons.qimen81Patterns}, 大六壬=${audit.verifiedCanons.daliurenGenerals12}+${audit.verifiedCanons.daliurenMethods9}, 周易大象=${audit.verifiedCanons.zhouyiDaxiang64}, 增刪=${audit.verifiedCanons.zengshanRules16}, 黃道旬度=${audit.verifiedCanons.zodiacDecans}, 貝赫尼亞恆星=${audit.verifiedCanons.behenianFixedStars}, 吠陀大運=${audit.verifiedCanons.vedicDasha9}, 基因天命=${audit.verifiedCanons.geneKeys64}, 偉特塔羅=${audit.verifiedCanons.tarot78Cards}, 子平神峰=${audit.verifiedCanons.zipingShenfeng28}, 希臘化點星=${audit.verifiedCanons.hellenisticLotsStars24}, 紫微雙星=${audit.verifiedCanons.ziweiDualStars24}, 吠陀瑜伽=${audit.verifiedCanons.vedicYogas22}, 中州星系=${audit.verifiedCanons.zhongzhouSystems72}, 盲派淵海=${audit.verifiedCanons.mangpaiYuanhai17}, 占星五書飛宮=${audit.verifiedCanons.dorotheusLillyBonatti22}, 傑米尼=${audit.verifiedCanons.jaiminiKarakas14}, 黃金策易林=${audit.verifiedCanons.huangjinceYilin22}, 協紀三要=${audit.verifiedCanons.xiejiSanyao20}, 千里造化=${audit.verifiedCanons.qianliZaohua20}, 太微骨髓=${audit.verifiedCanons.taiweiGusui20}, 瓦倫斯波納蒂=${audit.verifiedCanons.valensBonatti18}, 托特七十八度=${audit.verifiedCanons.thothPollack22}, 梅花乾鑿度=${audit.verifiedCanons.meihuaQianzaodu16}, 梁氏盲派=${audit.verifiedCanons.liangMangpaiModern20}, 欽天中州=${audit.verifiedCanons.qintianZihuaModern20}, 心理行運=${audit.verifiedCanons.astroPsychModern20}, 現代塔羅=${audit.verifiedCanons.tarotGreerWenModern20}, 人類圖黃金路徑=${audit.verifiedCanons.hdGeneKeysModern18}, 沈氏高島吠陀=${audit.verifiedCanons.shenTakashimaVedicModern18}, 攔江玉照=${audit.verifiedCanons.lanjiangYuzhao24}, 斗數準繩=${audit.verifiedCanons.doushuGuji20}, 古典占星八書=${audit.verifiedCanons.firmicusManilius18}, BaziQA時序=${audit.verifiedCanons.baziqaTemporalRules12}, 七政四餘=${audit.verifiedCanons.qizhengSiyu23}, 楊公形巒=${audit.verifiedCanons.yangGongFengShui21}, 納甲六爻=${audit.verifiedCanons.liuyaoNajia39}, 吠陀分盤宮力=${audit.verifiedCanons.vedicDivisionalBhava24}, 塔羅宮廷尊貴=${audit.verifiedCanons.tarotCourtDignity28}, 子平正變格=${audit.verifiedCanons.baziGejuCases20}, 卡巴拉深典=${audit.verifiedCanons.kabbalahClassicsDeep30}, 吠陀九宿擇時=${audit.verifiedCanons.vedicTarabalaMuhurtha28}, 希臘黃道解放=${audit.verifiedCanons.hellenisticZodiacalReleasing20}, 人類圖角色迴路=${audit.verifiedCanons.hdProfilesCircuitry27}`,
  );

  if (MODE === "audit") {
    console.log("=== OFFLINE KB AUDIT PASSED ===");
    return;
  }

  if (MODE === "manifest") {
    const catalogPath = path.join(DATA_DIR, "githubResearchCatalog.generated.ts");
    const catalogSrc = fs.readFileSync(catalogPath, "utf8");
    const syncedAt = catalogSrc.match(/GITHUB_CATALOG_SYNCED_AT\s*=\s*"([^"]+)"/)?.[1] || audit.checkedAt;
    const totalStars = Number(catalogSrc.match(/GITHUB_CURATED_TOTAL_STARS\s*=\s*(\d+)/)?.[1] || 0);
    const verifiedSection = catalogSrc.split("export const VERIFIED_GITHUB_REPOS")[1]?.split("export const DISCOVERED_GITHUB_REPOS")[0] || "";
    const discoveredSection = catalogSrc.split("export const DISCOVERED_GITHUB_REPOS")[1] || "";
    const curatedLiveRepoCount = (verifiedSection.match(/"repo":/g) || []).length;
    const discoveredRepoCount = (discoveredSection.match(/"repo":/g) || []).length;

    writeGeneratedTs(
      "kbManifest.generated.ts",
      `Audited at ${audit.checkedAt}`,
      `export const KB_MANIFEST = ${JSON.stringify(
        {
          syncedAt,
          dbFileCount: audit.dbFileCount,
          totalKb: Number((audit.totalBytes / 1024).toFixed(1)),
          totalLines: audit.totalLines,
          verifiedCanons: audit.verifiedCanons,
          curatedLiveRepoCount,
          curatedTotalStars: totalStars,
          discoveredRepoCount,
        },
        null,
        2,
      )} as const;`,
    );
    console.log(
      `=== MANIFEST-ONLY SYNC COMPLETE: ${audit.dbFileCount} DBs, preserved ${curatedLiveRepoCount} curated repos (★${totalStars.toLocaleString()}) + ${discoveredRepoCount} discovered repos ===`,
    );
    return;
  }

  console.log(`→ Syncing ${CURATED_REPOS.length} curated GitHub metaphysics repositories...`);
  const syncedCurated = [];
  for (const item of CURATED_REPOS) {
    const res = await fetchRepoMetadata(item);
    syncedCurated.push(res);
  }
  const liveCurated = syncedCurated.filter((r) => r.live).sort((a, b) => b.stars - a.stars);
  const deadCurated = syncedCurated.filter((r) => !r.live);
  if (deadCurated.length > 0) {
    console.warn("⚠ Non-200 repos skipped:", deadCurated.map((d) => `${d.repo} (${d.status})`).join(", "));
  }
  if (liveCurated.length < Math.max(80, Math.floor(CURATED_REPOS.length * 0.75))) {
    throw new Error(
      `Aborting catalog overwrite: only ${liveCurated.length}/${CURATED_REPOS.length} repos returned HTTP 200 (likely GitHub API rate limit). Set GITHUB_TOKEN or authenticate gh CLI.`
    );
  }

  console.log("→ Discovering additional high-star open-source metaphysics repositories...");
  const discovered = await discoverFreshRepos(new Set(CURATED_REPOS.map((r) => r.repo)));

  const syncedAt = new Date().toISOString();
  const totalStars = liveCurated.reduce((s, r) => s + r.stars, 0);

  writeGeneratedTs(
    "githubResearchCatalog.generated.ts",
    `Last synced from GitHub REST API at ${syncedAt}`,
    `export interface VerifiedGitHubRepo {
  repo: string;
  domain: string;
  camp: string;
  books: string[];
  stars: number;
  pushedAt: string;
  license: string;
  language: string;
  description: string;
  htmlUrl: string;
}

export interface DiscoveredGitHubRepo {
  repo: string;
  topic: string;
  stars: number;
  pushedAt: string;
  language: string;
  description: string;
  htmlUrl: string;
}

export const GITHUB_CATALOG_SYNCED_AT = ${JSON.stringify(syncedAt)};
export const GITHUB_CURATED_TOTAL_STARS = ${totalStars};

export const VERIFIED_GITHUB_REPOS: VerifiedGitHubRepo[] = ${JSON.stringify(
      liveCurated.map(({ status: _s, live: _l, ...rest }) => rest),
      null,
      2,
    )};

export const DISCOVERED_GITHUB_REPOS: DiscoveredGitHubRepo[] = ${JSON.stringify(discovered, null, 2)};`,
  );

  writeGeneratedTs(
    "kbManifest.generated.ts",
    `Audited at ${audit.checkedAt}`,
    `export const KB_MANIFEST = ${JSON.stringify(
      {
        syncedAt,
        dbFileCount: audit.dbFileCount,
        totalKb: Number((audit.totalBytes / 1024).toFixed(1)),
        totalLines: audit.totalLines,
        verifiedCanons: audit.verifiedCanons,
        curatedLiveRepoCount: liveCurated.length,
        curatedTotalStars: totalStars,
        discoveredRepoCount: discovered.length,
      },
      null,
      2,
    )} as const;`,
  );

  console.log(
    `=== SYNC COMPLETE: ${liveCurated.length} live repos (★${totalStars.toLocaleString()} total) + ${discovered.length} newly discovered repos ===`,
  );
}

main().catch((err) => {
  console.error("KB Sync/Audit failed:", err);
  process.exit(1);
});
