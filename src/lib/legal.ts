/**
 * GENSHU · 玄樞 — Dual-Platform App Store & Google Play Legal / Privacy Single Source of Truth
 *
 * Aligns standalone `/privacy`, `/terms`, `/support` routes, in-app `CommercialInfoModal`,
 * and `PricingModal` subscription disclosures with:
 * - Apple App Store Review Guidelines (1.5, 3.1.1, 3.1.2, 4.3, 5.1.1, 5.1.2)
 * - Google Play Data Safety, Account/Data Deletion, Billing & Children's Privacy policies
 * - GDPR / CCPA / Taiwan Personal Data Protection Act (個人資料保護法)
 */

import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

// TODO（營運主體，第三期標記）：operatorName 目前為產品團隊名義；
// 正式公司名稱／統一編號／登記地址待 Lee 提供後補入，勿臆測填寫。
export const LEGAL_META = {
  brandName: "GENSHU · 玄樞",
  coveredProducts: "GENSHU · 玄樞（旗艦版）與 GENSHU | TAROT（玄樞塔羅獨立版）",
  operatorName: "GENSHU · 玄樞產品團隊",
  officialDomain: "https://www.genshu.app",
  supportEmail: "support@genshu.app",
  privacyEmail: "privacy@genshu.app",
  effectiveDate: "2026-12-17",
  lastUpdated: "2026-12-23",
  termsVersion: "2026-12-23",
  operatorNote: "正式營運主體（公司名稱、統一編號、登記地址）待補登；補登前，本服務由 GENSHU · 玄樞產品團隊提供，聯繫方式如下。",
  deletionResponseSla: "7 個工作日內",
  supportResponseSla: "2 個工作日內",
  minimumAgeGlobal: 13,
  minimumAgeEea: 16,
  governingLaw: "中華民國（台灣）法律",
} as const;

export interface DataSafetyRow {
  category: string;
  examples: string;
  purpose: string;
  storageAndRetention: string;
  linkedToIdentity: string;
  sharedOrSold: string;
}

/**
 * Structured disclosure aligned with Apple App Privacy Nutrition Labels
 * & Google Play Console Data Safety Form.
 */
export const DATA_SAFETY_MATRIX: DataSafetyRow[] = [
  {
    category: "生辰與排盤輸入參數",
    examples: "顯示稱呼、出生年月日、時辰、出生城市經緯度、性別選項",
    purpose: "即時進行天文真太陽時換算、歷史夏令時校準與東西十脈確定性排盤運算",
    storageAndRetention: "預設僅存於您的個人裝置本機儲存空間；送至排盤介面之請求僅於記憶體瞬時運算，運算結束即丟棄，不寫入伺服器資料庫",
    linkedToIdentity: "未綁定個人身分（免註冊即可使用）",
    sharedOrSold: "絕不共享、絕不出售、絕不用於廣告追蹤",
  },
  {
    category: "收藏命造、占卜日誌與塔羅學習紀錄",
    examples: "親友檔案清單、塔羅／盧恩／六爻日誌、塔羅牌典個人筆記、學院測驗／記憶翻卡（SRS）／成就進度與日常回饋",
    purpose: "方便您於本機快速切換檔案、回顧占卜歷史、追蹤學習進度與匯出備份",
    storageAndRetention: "100% 存放於您個人裝置之本機儲存空間（含 iOS/Android App 安全偏好儲存），您可隨時一鍵匯出或永久清除",
    linkedToIdentity: "僅存本機裝置，不傳送至任何外部伺服器",
    sharedOrSold: "絕不共享、絕不出售",
  },
  {
    category: "選用裝置權限：系統推播通知",
    examples: "裝置推播訂閱權杖（僅於您主動開啟每日節氣／吉時提醒時建立）",
    purpose: "傳送您所選擇的節氣提醒或日常覺察通知",
    storageAndRetention: "僅保留至您於系統設定或應用程式內關閉通知為止",
    linkedToIdentity: "僅供傳遞通知，不含姓名或生辰內容",
    sharedOrSold: "僅透過系統推播通道傳送，絕不用於行銷廣告",
  },
  {
    category: "選用 Google 帳號登入與個人雲端備份",
    examples: "Google 基本識別資料（姓名、Email、頭像）與加密儲存於您個人 Google Drive 隱藏應用程式空間（appDataFolder）之命盤備份檔",
    purpose: "僅在您主動點擊「使用 Google 帳號登入」時啟用，用於跨裝置備份與還原命造檔案、占卜日誌與活盤紀錄",
    storageAndRetention: "OAuth 授權憑證僅以 AES-256-GCM 加密保存於 HttpOnly Cookie；備份檔直接儲存於您個人的 Google Drive 專屬隱藏空間（絕不讀取其他雲端檔案），GENSHU 伺服器不建立也不留存任何命盤資料庫",
    linkedToIdentity: "僅於您主動連結 Google 帳號時綁定",
    sharedOrSold: "絕不共享、絕不出售、絕不用於廣告追蹤",
  },
  {
    category: "訂閱權益與交易憑證",
    examples: "訂閱方案等級（Free / Pro / Master）、續訂狀態與平台匿名交易識別碼",
    purpose: "驗證付費功能開通狀態、提供跨裝置回復購買與客服查核",
    storageAndRetention: "所有刷卡與扣款均由 Apple App Store、Google Play 或符合 PCI-DSS 安全標準之網頁金流商直接處理；本站絕不經手或儲存完整信用卡號",
    linkedToIdentity: "僅供權益驗證與法定義務留存",
    sharedOrSold: "僅與您選用之官方商店／金流商完成交易核驗，絕不出售",
  },
  {
    category: "基礎連線安全與防濫用紀錄",
    examples: "瞬時連線頻率計數與錯誤狀態碼",
    purpose: "防範惡意流量攻擊、維持排盤服務穩定與安全防護",
    storageAndRetention: "僅於記憶體短暫計數以執行速率限制，不建立個人化瀏覽檔案，亦不植入第三方廣告追蹤像素",
    linkedToIdentity: "未連結至個人命盤資料",
    sharedOrSold: "絕不共享、絕不出售",
  },
];

export const PERMISSION_DISCLOSURES = [
  {
    permission: "通知權限（選用）",
    scope: "僅於您主動開啟節氣提醒或日常覺察通知時請求。",
    handling: "您隨時可於 iOS「設定 → 通知」、Android「應用程式通知設定」或瀏覽器權限中撤銷授權。",
  },
  {
    permission: "跨 App 追蹤權限（無追蹤）",
    scope: "GENSHU · 玄樞不嵌入任何第三方廣告聯播網 SDK，不存取 IDFA／廣告識別碼，亦不進行跨應用程式或跨網站行為追蹤。",
    handling: "符合 Apple App Tracking Transparency（無追蹤）與 Google Play 無個人化廣告追蹤標準。",
  },
] as const;

export const SUBSCRIPTION_COMPLIANCE_SUMMARY =
  "付費訂閱將透過您選用的官方管道（Apple App Store、Google Play 或網頁安全金流）計費；若為自動續訂方案，將於當期結束前 24 小時自動續約扣款。您可隨時於到期前至少 24 小時至 Apple ID「訂閱項目」、Google Play「付款與訂閱」或原訂購平台取消續訂，亦可隨時透過相同帳號「回復購買」。";

export const SUBSCRIPTION_POLICY_ITEMS = [
  {
    title: "方案透明與計費週期",
    body: "GENSHU · 玄樞提供免費探索版、深度探索版 Pro（月繳／年繳）與專業顧問版 Master（月繳／年繳）。所有價格、幣別與扣款週期於確認訂購前均清楚揭露，無隱藏費用。",
  },
  {
    title: "自動續訂與取消方式（Apple 3.1.2 / Google Play 規範）",
    body: "透過 Apple App Store 或 Google Play 訂購之訂閱方案，除非您於目前訂閱週期結束前至少 24 小時關閉自動續訂，否則將自動續約並於到期前 24 小時內向您的商店帳戶扣款。取消方式：iOS 請前往「設定 → Apple ID → 訂閱項目」；Android 請前往「Google Play → 個人頭像 → 付款與訂閱 → 訂閱」；網頁版請聯繫客服或透過原金流憑證管理連結辦理。",
  },
  {
    title: "回復購買（Restore Purchases）與權益同步",
    body: "更換裝置或重新安裝 App 時，使用原訂購之 Apple ID 或 Google 帳號登入並點擊「回復購買」，即可免費恢復既有有效訂閱權益，無須重複付費。",
  },
  {
    title: "退費與爭議處理",
    body: "經由 Apple App Store 或 Google Play 購買之交易，依 Apple / Google 官方退費機制由各平台審核辦理；網頁版付費訂單若於扣款異常或 7 日猶豫期內尚未啟用完整專屬服務，請檢附訂單編號來信 support@genshu.app，我們將於 2 個工作日內協助處理。",
  },
] as const;

export const DATA_DELETION_STEPS = [
  {
    step: "01",
    title: "應用程式與網頁內一鍵清除本機資料（立即生效）",
    detail:
      "點擊下方「一鍵清除本機所有資料」按鈕，或於玄樞工作台「生辰命造工坊 → 清除本機記憶」、GENSHU | TAROT「設定 → 清除本機塔羅資料」執行清空，系統將立即永久刪除您裝置內的所有檔案、占卜日誌、學習進度與偏好設定。",
  },
  {
    step: "02",
    title: "撤銷通知與裝置權限（立即生效）",
    detail:
      "若曾開啟推播通知權限，請同步於 iOS／Android 系統設定或瀏覽器網站設定中關閉權限，或直接解除安裝應用程式以釋放全部本機暫存空間。",
  },
  {
    step: "03",
    title: "Google 雲端備份與帳號連結自助刪除（立即生效）",
    detail: `若您曾連結 Google 帳號並上傳備份，隨時可於工作台「帳號備份 → 刪除雲端備份並登出帳號」或本頁下方工具立即永久刪除 Google Drive 專屬空間內的備份檔並撤銷授權；如需查詢或協助刪除客服信件紀錄，請寄信至 ${LEGAL_META.privacyEmail}（我們將於 ${LEGAL_META.deletionResponseSla} 完成刪除並回信確認）。`,
  },
] as const;

export const DISCLAIMER_HIGHLIGHTS = [
  {
    title: "自我覺察與文化研究定位",
    body: "GENSHU · 玄樞及 GENSHU | TAROT（玄樞塔羅）提供之天文曆法計算、1909 偉特塔羅典籍學習與東西方文化符號對照，屬於文化研究、自我探索與生活節奏參考工具，旨在協助使用者整理思路與覺察個人慣性。",
  },
  {
    title: "非醫療、非心理治療、非法律與非投資建議",
    body: "全站所有命盤解讀、五行養生提示、職涯財富分析與合盤建議，均不構成醫師診斷、醫療處置、心理諮商治療、法律意見或金融投資建議。面對健康、情緒困擾、法律爭議或重大財務決策時，請務必諮詢合格專業人員。",
  },
  {
    title: "娛樂參考，不保證準度",
    body: "所有排盤、預測、評分與節律曲線均為文化符號與統計模型的參考呈現，不保證準確性，也不構成任何結果承諾。活盤記分本的準度僅反映你個人紀錄的核對結果，零紀錄時不顯示實測準度。",
  },
  {
    title: "情緒危機資源",
    body: "若你正處於情緒低谷或危機之中，請優先尋求真人支持：安心專線 1925（24 小時）、生命線 1995、張老師 1980。本服務不能取代專業協助，也不應延誤你求助的時機。",
  },
  {
    title: "反宿命論與自由意志原則",
    body: "本站嚴格反對宿命恐嚇與迷信綁定。所有分析均僅呈現傾向與節奏參考，您對人生、關係與財務選擇始終擁有完整自主決定權。",
  },
] as const;


/**
 * 正式服務條款條文（/terms 全文呈現；活盤實驗室同意勾選綁定 LEGAL_META.termsVersion）。
 * 營運主體資料待 Lee 提供後補登，勿臆測。
 */
export const TERMS_ARTICLES = [
  {
    title: "第一條　總則與同意",
    paragraphs: [
      "本服務條款（下稱「本條款」）規範您使用 GENSHU · 玄樞及 GENSHU | TAROT（合稱「本服務」）之權利義務。您瀏覽、安裝或使用本服務，即視為已閱讀、瞭解並同意本條款與隱私權政策；不同意者，請勿使用本服務。",
      "活盤實驗室等特定功能於首次進入時另以勾選方式取得您的明示同意，並記錄同意時間與條款版本，作為雙方合意之證明。",
      "未滿十三歲（歐盟及歐洲經濟區未滿十六歲）之使用者，應經法定代理人同意並陪同使用；付費功能之購買，視為已取得法定代理人同意。",
    ],
  },
  {
    title: "第二條　服務性質",
    paragraphs: [
      "本服務提供八字、紫微斗數、六爻、塔羅、占星等東西方傳統文化之排盤計算、典籍整理、流派對照與自我探索工具，屬文化研究、娛樂參考與生活節奏整理之性質。",
      "本服務之運算採確定性演算法與公開典籍資料庫，不同流派之見解並列呈現並標明依據，不主張單一權威結論。",
    ],
  },
  {
    title: "第三條　非專業建議之劃界",
    paragraphs: [
      "本服務不構成醫療診斷或處置、心理諮商或心理治療、法律意見、金融投資建議，亦不取代醫師、心理師、律師、會計師或合格投資顧問之專業判斷。",
      "涉及健康、情緒困擾、法律爭議或重大財務決策時，您應諮詢合格專業人員；因未諮詢專業人員而自行決策所生之後果，由您自行承擔。",
      "若您處於情緒危機，請優先尋求真人協助：安心專線 1925、生命線 1995、張老師 1980。本服務不應延誤您求助之時機。",
    ],
  },
  {
    title: "第四條　準度不保證",
    paragraphs: [
      "所有排盤、解讀、評分、節律曲線與預測，均為文化符號與統計模型之參考呈現，不保證準確性、完整性或特定結果，亦不構成改運、招財、避災或任何效果之承諾。",
      "活盤實驗室之記分本僅反映您個人紀錄之事後核對結果；無紀錄時不顯示實測準度，該數字不代表對未來事件之保證。",
      "您對人生、關係、健康與財務之選擇，始終保有完整自主決定權，本服務嚴格反對宿命恐嚇與迷信綁定。",
    ],
  },
  {
    title: "第五條　使用者義務",
    paragraphs: [
      "您應提供正確之輸入資料，並妥善保管裝置與帳號；因資料錯誤所生之解讀偏差，本服務不負責任。",
      "輸入他人生辰資料進行合盤或收藏者，您應確保已取得當事人之同意，並自行保管裝置內之資料。",
      "您不得以自動化爬蟲、惡意壓測、逆向工程、規避速率限制或其他干擾方式，影響本服務之正常運作；違反者，本服務得限制或終止您之使用。",
    ],
  },
  {
    title: "第六條　個人資料與隱私",
    paragraphs: [
      "本服務採本機優先原則：生辰、收藏檔案與占卜紀錄預設僅存於您的裝置，不上傳伺服器；選用之雲端備份與帳號功能，依隱私權政策辦理。",
      "個人資料之蒐集、處理與利用，依中華民國個人資料保護法及本服務隱私權政策；您得依政策所載方式行使查詢、更正、刪除等權利。",
    ],
  },
  {
    title: "第七條　付費、訂閱與退費",
    paragraphs: [
      "付費方案之價格、幣別、計費週期與功能範圍，於您確認訂購前清楚揭露；未揭露之費用，不向您收取。",
      "自動續訂方案於當期結束前自動續約扣款，您得於到期前依原訂購平台（Apple App Store、Google Play 或網頁金流）之方式取消續訂，取消後仍可使用至當期結束。",
      "經由 Apple 或 Google 購買之交易，退費依各平台官方機制辦理；網頁版訂單於扣款異常，或於七日內尚未啟用完整專屬服務者，得檢附訂單編號來信申請，本服務於二個工作日內回覆處理。消費者保護法另有強制規定者，從其規定。",
      "免費排盤功能不因付費方案之推出而取消；付費內容為深度解讀、報告與進階工具。",
    ],
  },
  {
    title: "第八條　智慧財產權",
    paragraphs: [
      "本服務之介面設計、品牌標誌、結構化譯文、演算法架構與報告排版，受著作權法、商標法等智慧財產權法保護；古典原典屬公共領域，其整理、譯註與編排之權利歸本服務所有。",
      "您得下載個人命書、分享卡作為非商業之個人典藏與社群分享；專業顧問方案於有效訂閱期間，得於一對一諮詢情境交付報告。未經書面授權，不得轉售原始資料庫、大量擷取內容，或用以重建競品服務。",
    ],
  },
  {
    title: "第九條　服務變更與中斷",
    paragraphs: [
      "本服務得因維護、升級或不可抗力，暫停或變更部分功能，並以合理方式公告；因電信中斷、裝置故障或不可抗力所生之資料遺失，本服務不負賠償責任，建議您定期匯出備份。",
    ],
  },
  {
    title: "第十條　責任限制",
    paragraphs: [
      "在法律允許之最大範圍內，本服務對因使用或無法使用本服務所生之間接、衍生或懲罰性損害，不負賠償責任；本服務之賠償責任總額，以您就該爭議服務已實際支付之金額為上限。",
      "前項限制不適用於因本服務故意或重大過失所生之損害，亦不排除消費者保護法等強制規定所保障之權利。",
    ],
  },
  {
    title: "第十一條　條款變更",
    paragraphs: [
      "本服務得修訂本條款，修訂後於本頁公告並更新版本日期；重大變更將以顯著方式通知。您於修訂生效後繼續使用本服務，視為同意修訂後之條款；不同意者，應停止使用並得依第七條辦理退費。",
    ],
  },
  {
    title: "第十二條　準據法與管轄",
    paragraphs: [
      "本條款之解釋與適用，以中華民國（台灣）法律為準據法。",
      "因本條款或本服務所生之爭議，雙方應先以誠信協商解決；協商不成而涉訟時，雙方同意以臺灣臺北地方法院為第一審管轄法院。但法律另有強制規定（包括消費者保護法之管轄規定）者，從其規定。",
    ],
  },
] as const;

export const SUPPORT_FAQS = [
  {
    q: "如何刪除我在 GENSHU · 玄樞留下的所有資料？",
    a: "因為預設所有生辰、收藏檔案與占卜紀錄都只儲存在您自己的裝置上，您可以直接點擊本頁或「隱私權政策」中的「一鍵清除本機所有資料」，即可立即永久清空。若曾來信客服或涉及訂閱紀錄刪除，請寄信至 privacy@genshu.app，我們將於 7 個工作日內處理完成。",
  },
  {
    q: "如何取消 iOS（App Store）或 Android（Google Play）訂閱？",
    a: "請在目前計費週期結束前至少 24 小時辦理取消：iPhone / iPad 請前往「設定 → 最上方您的姓名（Apple ID）→ 訂閱項目 → GENSHU · 玄樞 → 取消訂閱」；Android 請開啟「Google Play 商店 → 右上角個人頭像 → 付款與訂閱 → 訂閱 → GENSHU · 玄樞 → 取消訂閱」。取消後仍可使用至當期結束。",
  },
  {
    q: "換新手機或重裝後，如何找回原本的命盤檔案與會員權益？",
    a: "會員訂閱權益可於 App 內點擊「回復購買」並使用原訂購 Apple ID／Google 帳號自動恢復。命盤檔案與占卜日誌則提供兩種方式：一、於工作台右上角「帳號備份」登入 Google 帳號，一鍵備份至您個人的 Google Drive 專屬隱藏空間並在換機後還原；二、免登入直接下載 JSON 離線備份檔，於新裝置匯入即可完整還原。",
  },
  {
    q: "我不知道自己的精確出生時辰，結果會不準嗎？",
    a: "您可以安心勾選「不確定時辰」。系統不會猜測或虛構時柱與上升點，而是自動降權對時辰高度敏感的項目，改由年月日三柱八字、太陽月亮相位、印度月宿與人類圖主軸進行分析，並清楚標示可信度範圍。",
  },
  {
    q: "為什麼不需要註冊帳號也能免費使用？",
    a: `我們秉持本機優先與最小化資料蒐集原則，讓您在不揭露電子郵件或手機號碼的前提下，也能安心排盤、使用 GENSHU | TAROT 完整離線抽牌與學院功能，並查詢 ${KB_MANIFEST.dbFileCount} 座典籍百科與收藏親友檔案。`,
  },
  {
    q: "GENSHU | TAROT（玄樞塔羅）支援離線使用嗎？如何清除塔羅本機紀錄？",
    a: "支援。GENSHU | TAROT 內建全部 78 張 1909 偉特原典牌面、102 題互動學院、記憶翻卡與三首療癒原聲，飛航模式下仍可完整操作。您隨時可於「日誌」匯出 JSON 備份，或於右上角「設定 → 清除本機塔羅資料」經兩段確認後立即永久清空裝置內所有塔羅紀錄。",
  },
] as const;
