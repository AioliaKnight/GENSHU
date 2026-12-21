"use client";

import React from "react";
import { ArrowUpRight, Compass, Layers, Scale, ShieldAlert } from "lucide-react";
import type { TabKey } from "@/components/layout/MobileBottomNav";

interface RelatedLinkItem {
  target: TabKey;
  title: string;
  badge: string;
  reason: string;
}

interface ModuleRelationSpec {
  eyebrow: string;
  comparisonTitle: string;
  comparisonNote: string;
  /** Peak-End protective takeaway (Loss Aversion): one concrete blind spot to avoid */
  guardrail?: string;
  links: RelatedLinkItem[];
}

const DEFAULT_GUARDRAIL: Partial<Record<TabKey, string>> = {
  overview: "只看單一高分容易過度樂觀；先點「東西論證」確認矛盾修煉題，能避開一半以上的決策盲區。",
  cross: "東強西弱或西強東弱代表「外在機會與內在節奏錯位」，切忌硬衝——先回對應原典核對喜用與行運。",
  personal: "六大領域切忌同時全面開戰；每次只鎖定 1 條防踩雷紅線執行 30 天，最能守住既有成果。",
  "living-chart": "活盤校準紀錄保存在本機，偶爾漏打 1 天不會歸零；連續微調 7 天後就能看出真實個人波峰。",
  bazi: "切勿只憑單一神煞或身強身弱標籤下定論；務必合參調候與通關用神，避免補錯五行反增耗損。",
  ziwei: "看到流年化忌先別慌——化忌標示「最該守住的破口」，提早設下邊界反而能化危機為穩健資產。",
  natal: "刑沖相位是成長張力源頭而非宿命懲罰；搭配人類圖內在權威確認行動時機，能大幅減少內耗。",
  humandesign: "挫敗、苦澀、憤怒、失望出現時，先暫停承諾。",
  kabbalah: "路徑失衡時容易陷入單柱偏執；對照三柱平衡能避免在衝動或過度壓抑中錯失關鍵轉機。",
  tarot: "同一件事短時間反覆重抽容易被焦慮干擾；先落地執行首抽提醒，滿一週再回頭覆盤最準。",
  runes: "逆位符文提醒「能量受阻需要改道」，強行硬碰只會耗損資源，先處理阻礙根源再推進。",
  iching: "易經重「時位」：潛龍勿用時盲目出頭最易受損，先看清當前爻位再決定進退。",
  liuyao: "旬空代表條件尚未成熟，切忌在條件落空時貿然簽約或大額投入，等出空應期再出手最穩。",
  kline: "築底年最忌槓桿擴張與情緒換軌；在低谷期練功蓄勢，才能在主升段來臨時完整吃到紅利。",
  timing: "「宜低調」日把關鍵簽約與高風險談判往後延 1～2 天，就能低成本避開可預見的溝通摩擦。",
  compat: "低分合盤的風險不在「不適合」，而在「沒事先講清楚分工邊界」；提早寫下協作協議即可防損。",
  tools: "風水與奇門佈局貴在減法與整潔；先移除煞氣雜物與壓迫動線，效果遠勝堆疊過多開運物。",
  crystal: "配戴礦石重在呼應本命喜用與日常覺察，切忌同時混戴過多相沖五行反而分散專注力。",
  bindrune: "合體符印建議精簡在 2～3 枚核心符文內，意圖越單一清晰，越能成為有效的日常行動錨點。",
  naming: "命名切忌只追單一五格吉數而忽略八字喜用與生肖字根；四維均衡才能避免顧此失彼。",
};

export const MODULE_RELATIONS: Record<TabKey, ModuleRelationSpec> = {
  overview: {
    eyebrow: "接著看",
    comparisonTitle: "先看總論，再看東西異同與六大領域",
    comparisonNote:
      "想看東方與西方哪裡一致、哪裡拉扯，接著看「東西論證」與「人生專論」。",
    links: [
      { target: "cross", title: "東西論證", badge: "東西對照", reason: "看一致與分歧" },
      { target: "personal", title: "人生專論", badge: "六大領域", reason: "六大領域行動清單" },
      { target: "kline", title: "運勢 K 線", badge: "45 年趨勢", reason: "把今年放進十年大運看" },
    ],
  },
  cross: {
    eyebrow: "深入單一系統",
    comparisonTitle: "東方看氣候與人事，西方看心理與能量",
    comparisonNote:
      "東強西弱或西強東弱，代表外在節奏與內在需求有落差。點下方系統看依據。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "東方氣候", reason: "看喜用神與五行流通" },
      { target: "ziwei", title: "紫微斗數", badge: "東方人事", reason: "看十二宮與流年四化" },
      { target: "natal", title: "西洋星盤", badge: "西方心理", reason: "看相位、水逆與吠陀大運" },
    ],
  },
  personal: {
    eyebrow: "延伸到關係與決策",
    comparisonTitle: "看懂自己後，對照時間與人際",
    comparisonNote:
      "涉及伴侶、合夥人或眼前難題，再搭配合盤與占決。",
    links: [
      { target: "compat", title: "雙人合盤", badge: "三脈配對", reason: "把本命喜用神與夫妻宮實際帶入雙人五行與比較盤" },
      { target: "kline", title: "運勢 K 線", badge: "時間窗口", reason: "對齊黃金十年大運與年度高低起伏波段" },
      { target: "tarot", title: "偉特塔羅", badge: "當下覺察", reason: "為眼前的抉擇抽牌" },
    ],
  },
  "living-chart": {
    eyebrow: "延伸閱讀",
    comparisonTitle: "活盤校準後，對照原典與未來節奏",
    comparisonNote:
      "活盤記錄日常狀態。點下方看對應原典或長期趨勢。",
    links: [
      { target: "cross", title: "東西論證", badge: "東西對照", reason: "核對十脈先天共識分數與東西體系分歧點" },
      { target: "kline", title: "運勢 K 線", badge: "宏觀週期", reason: "對照雙軌時間場中的十年大運與流年節奏" },
      { target: "personal", title: "人生專論", badge: "行動手冊", reason: "把盲點提醒落實到日常" },
    ],
  },
  bazi: {
    eyebrow: "八字 × 紫微",
    comparisonTitle: "八字看五行與大運，紫微看十二宮人事",
    comparisonNote:
      "八字看喜用五行與大運，紫微補上事件發生的宮位。",
    links: [
      { target: "ziwei", title: "紫微斗數", badge: "宮位對照", reason: "對照八字格局與紫微命遷財官四化飛星" },
      { target: "kline", title: "運勢 K 線", badge: "大運走勢", reason: "將八字大運流年化為 45 年視覺化趨勢曲線" },
      { target: "naming", title: "命名工坊", badge: "取名改名", reason: "取名、改名與喜用契合" },
    ],
  },
  ziwei: {
    eyebrow: "紫微 × 八字",
    comparisonTitle: "紫微看宮位與四化，八字看五行平衡",
    comparisonNote:
      "紫微點出壓力來源，八字確認喜用，合盤看兩人牽動。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "五行底盤", reason: "從四參合喜用神與窮通調候確認整體承載力" },
      { target: "compat", title: "雙人合盤", badge: "四化互飛", reason: "檢視你與伴侶／合夥人的紫微四化互飛影響" },
      { target: "cross", title: "東西論證", badge: "跨脈對照", reason: "紫微與星盤是否一致" },
    ],
  },
  natal: {
    eyebrow: "星盤 × 人類圖",
    comparisonTitle: "星盤看性格與行運，人類圖看決策方式",
    comparisonNote:
      "星盤看心理動機與行運，人類圖看類型、策略與內在權威。",
    links: [
      { target: "humandesign", title: "人類圖", badge: "同源星曆", reason: "看 64 閘門與決策方式" },
      { target: "tarot", title: "偉特塔羅", badge: "原型共鳴", reason: "對照本命太陽／月亮與塔羅靈魂牌、卡巴拉路徑" },
      { target: "cross", title: "東西論證", badge: "東西對照", reason: "天頂與官祿是否同向" },
    ],
  },
  humandesign: {
    eyebrow: "人類圖 × 星盤",
    comparisonTitle: "人類圖看何時回應，星盤看舞台領域",
    comparisonNote:
      "想看流年、方位與相處如何顯化，搭配星盤與專論。",
    links: [
      { target: "natal", title: "西洋星盤", badge: "星盤全貌", reason: "看相位、水逆與適合的城市" },
      { target: "personal", title: "人生專論", badge: "日常實踐", reason: "看內在權威與非我警訊如何落地於事業與感情" },
      { target: "cross", title: "東西論證", badge: "十脈合參", reason: "人類圖與八字紫微的共通強項" },
    ],
  },
  kabbalah: {
    eyebrow: "生命之樹 × 塔羅",
    comparisonTitle: "星盤定座標，生命之樹看意識，塔羅看當下",
    comparisonNote:
      "生命之樹串聯星盤與塔羅，抽牌後可看對應位置。",
    links: [
      { target: "tarot", title: "偉特塔羅", badge: "牌陣", reason: "牌陣在生命之樹的位置" },
      { target: "natal", title: "西洋星盤", badge: "行星同源", reason: "檢視映射至十質點的本命行星相位與宮位" },
      { target: "humandesign", title: "人類圖", badge: "能量藍圖", reason: "三柱與能量中心對照" },
    ],
  },
  tarot: {
    eyebrow: "塔羅 × 盧恩 × 六爻",
    comparisonTitle: "心理選塔羅，直覺選盧恩，是非選六爻",
    comparisonNote:
      "塔羅擅長拆關係心理與局勢；同一題也可用盧恩或六爻對照。",
    links: [
      { target: "runes", title: "盧恩符文", badge: "北歐直覺", reason: "獨立 24 古弗薩克符文占卜、合體盧恩與水晶手鍊" },
      { target: "liuyao", title: "六爻占決", badge: "東方吉凶", reason: "看成敗與應期" },
      { target: "kabbalah", title: "生命之樹", badge: "生命之樹", reason: "牌陣對應生命之樹" },
    ],
  },
  runes: {
    eyebrow: "盧恩 × 符印 × 水晶",
    comparisonTitle: "盧恩占卜，符印做桌布",
    comparisonNote:
      "抽完符文，可做成手機鎖屏，或挑五行水晶。",
    links: [
      { target: "bindrune", title: "符印鎖屏", badge: "合體盧恩", reason: "合成符印線稿與鎖屏" },
      { target: "crystal", title: "開運水晶", badge: "五行手串", reason: "依你的五行喜忌，挑選適合日常配戴的天然水晶" },
      { target: "tarot", title: "偉特塔羅", badge: "局勢", reason: "78 張牌看局勢細節" },
    ],
  },
  iching: {
    eyebrow: "易經 × 六爻 × 風水",
    comparisonTitle: "易經看卦象結構，六爻看事件應期",
    comparisonNote:
      "查完卦辭後，可把六爻帶入占決，或用奇門看方位。",
    links: [
      { target: "liuyao", title: "六爻占決", badge: "納甲", reason: "帶入六爻與變爻排盤" },
      { target: "tools", title: "奇門風水", badge: "後天方位", reason: "後天八卦與九宮佈局" },
      { target: "kabbalah", title: "生命之樹", badge: "東西易理", reason: "64 卦與十質點對應" },
    ],
  },
  liuyao: {
    eyebrow: "六爻 × 易經 × 奇門",
    comparisonTitle: "六爻看單一事件，易經看原典",
    comparisonNote:
      "起卦後可回易經讀原典，或用奇門挑談判方位。",
    links: [
      { target: "iching", title: "易經八卦", badge: "原典詳讀", reason: "讀本卦、之卦與十翼原典" },
      { target: "tools", title: "奇門風水", badge: "時空策略", reason: "找談判與行動方位" },
      { target: "tarot", title: "偉特塔羅", badge: "心理", reason: "看雙方心理與盲點" },
    ],
  },
  kline: {
    eyebrow: "長線 × 短期",
    comparisonTitle: "K 線看 45 年，擇吉挑 7～14 天",
    comparisonNote:
      "先看今年是擴張還是蓄勢，再用擇吉挑簽約日子。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "7～14 日擇吉", reason: "依喜用挑好日子與吉時" },
      { target: "bazi", title: "八字姓名", badge: "大運原典", reason: "看各步大運與喜忌" },
      { target: "personal", title: "人生專論", badge: "流月節奏", reason: "今年 12 流月清單" },
    ],
  },
  timing: {
    eyebrow: "擇吉 × 趨勢 × 方位",
    comparisonTitle: "K 線看大勢，擇吉選日子，奇門定方位",
    comparisonNote:
      "挑好日子後，再看方位與合作對象合不合。",
    links: [
      { target: "kline", title: "運勢 K 線", badge: "45 年大勢", reason: "所選日期的流年與大運" },
      { target: "tools", title: "奇門風水", badge: "方位配合", reason: "吉時搭配行動方位" },
      { target: "compat", title: "雙人合盤", badge: "合夥適配", reason: "合作前看雙方互補" },
    ],
  },
  compat: {
    eyebrow: "合盤 × 擇吉 × 空間",
    comparisonTitle: "八字、紫微、星盤三視角合盤",
    comparisonNote:
      "準備簽約、求婚或同居，再用擇吉挑日子、風水看方位。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "簽約約會日", reason: "為兩人挑吉日吉時" },
      { target: "tools", title: "奇門風水", badge: "共居方位", reason: "檢視居家九宮飛星、陽宅卦象與辦公室吉方" },
      { target: "personal", title: "人生專論", badge: "關係原型", reason: "回看關係專論" },
    ],
  },
  tools: {
    eyebrow: "風水 × 擇吉 × 奇門",
    comparisonTitle: "九宮飛星、陽宅卦象與奇門方位",
    comparisonNote:
      "搬家、簽約、入宅，再搭配擇吉挑日子。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "日課吉時", reason: "依喜用挑入宅、出行吉日" },
      { target: "compat", title: "雙人合盤", badge: "三脈合盤", reason: "八字、紫微飛星與西洋比較盤交叉評分" },
      { target: "liuyao", title: "六爻占決", badge: "一事一占", reason: "為搬家、談判起卦" },
    ],
  },
  crystal: {
    eyebrow: "水晶 × 符印 × 喜用",
    comparisonTitle: "依喜用五行挑日常水晶",
    comparisonNote:
      "配色依你的喜用五行，也可搭配符印桌布與居家方位。",
    links: [
      { target: "bindrune", title: "符印鎖屏", badge: "符印", reason: "與水晶呼應的符印鎖屏" },
      { target: "bazi", title: "八字姓名", badge: "喜用依據", reason: "水晶採用的喜用五行" },
      { target: "tools", title: "奇門風水", badge: "空間補運", reason: "喜用五行延伸到居家方位" },
    ],
  },
  bindrune: {
    eyebrow: "符印 × 水晶 × 盧恩",
    comparisonTitle: "合體盧恩符印，配你的喜用五行",
    comparisonNote:
      "做好符印，可搭配水晶，或回盧恩頁查 24 枚古符。",
    links: [
      { target: "crystal", title: "開運水晶", badge: "五行手串", reason: "搭配同一套喜用五行與符文吊墜客製實體礦石手串" },
      { target: "runes", title: "盧恩符文", badge: "符文原典", reason: "查閱 24 枚古弗薩克符文古詩原意或進行三石神諭占卜" },
      { target: "bazi", title: "八字姓名", badge: "喜用校準", reason: "符印配色的喜用依據" },
    ],
  },
  naming: {
    eyebrow: "命名 × 喜用 × 擇吉",
    comparisonTitle: "八字頁看現名，命名工坊挑新名",
    comparisonNote:
      "選好名字後，用擇吉挑登記或啟用的好日子。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "本命合參", reason: "四柱與現名對照" },
      { target: "timing", title: "專屬擇吉", badge: "報戶口擇日", reason: "報戶口、更名的吉日" },
      { target: "crystal", title: "開運水晶", badge: "五行補運", reason: "依喜用挑水晶" },
    ],
  },
};

interface RelatedModulesStripProps {
  activeTab: TabKey;
  onNavigate: (tab: TabKey) => void;
}

/**
 * GENSHU Cross-Module Related Navigation & Comparison Strip
 * Provides contextual comparison cues and 1-click cross-links between related systems
 * after separating independent tools (e.g. Tarot vs Runes, Compat vs FengShui/Qimen).
 */
export function RelatedModulesStrip({ activeTab, onNavigate }: RelatedModulesStripProps) {
  const spec = MODULE_RELATIONS[activeTab];
  if (!spec) return null;

  return (
    <section
      aria-label="相關功能"
      className="surface-card rounded-[3px] border border-[var(--border-subtle)] p-3.5 sm:p-5 space-y-3 sm:space-y-3.5 mt-5 sm:mt-6 no-print"
    >
      <div className="space-y-1 pb-2 sm:pb-2.5 border-b border-[var(--border-subtle)]/75">
        <h3 className="font-serif-editorial font-bold text-[14px] sm:text-base text-[var(--text-main)] leading-snug">
          <span className="sm:hidden">延伸閱讀與下一步建議</span>
          <span className="hidden sm:inline">{spec.comparisonTitle}</span>
        </h3>
        <div className="hidden sm:flex items-center gap-1.5 text-[11.5px] font-mono tracking-[0.06em] text-[var(--text-muted)]">
          <Scale className="w-3 h-3 tone-brand shrink-0" />
          <span>{spec.eyebrow}</span>
        </div>
      </div>

      {/* Peak-End Protective Takeaway (Ethical Loss-Aversion Guardrail) */}
      {(spec.guardrail || DEFAULT_GUARDRAIL[activeTab]) && (
        <div className="reading-well-accent rounded-[4px] px-3 py-2 sm:px-3.5 sm:py-2.5 text-[12px] sm:text-[13px] leading-[1.68] sm:leading-[1.74] flex items-start gap-2 sm:gap-2.5">
          <ShieldAlert className="w-4 h-4 tone-brand shrink-0 mt-0.5" />
          <div className="space-y-0.5 min-w-0">
            <span className="font-semibold text-[var(--text-main)] mr-1">本卷提醒：</span>
            <span className="text-[var(--text-secondary)]">
              {spec.guardrail || DEFAULT_GUARDRAIL[activeTab]}
            </span>
          </div>
        </div>
      )}

      <p className="hidden sm:block text-[12.5px] leading-[1.72] text-[var(--text-muted)]">
        {spec.comparisonNote}
      </p>

      {/* Hick's Law: Mobile shows #1 Primary full-width + #2/#3 compact 2-col; Desktop shows 3-col */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
        {spec.links.map((item, idx) => {
          const isPrimaryNext = idx === 0;
          return (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigate(item.target)}
              className={`group text-left rounded-[3px] p-3 sm:p-3.5 border cursor-pointer touch-manipulation btn-tactile flex flex-col justify-between gap-1.5 sm:gap-2 ${
                isPrimaryNext
                  ? "col-span-2 sm:col-span-1 bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)]"
                  : "col-span-1 surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-serif-editorial font-bold text-[13px] sm:text-[13.5px] text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors inline-flex items-center gap-1.5 min-w-0 truncate">
                  {item.target === "tools" || item.target === "runes" ? (
                    <Compass className="w-3.5 h-3.5 tone-gold shrink-0" />
                  ) : (
                    <Layers className="w-3.5 h-3.5 tone-brand shrink-0" />
                  )}
                  <span className="truncate">{item.title}</span>
                </span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <span
                    className={`text-[11.5px] px-1.5 py-0.5 rounded font-semibold ${
                      isPrimaryNext
                        ? "bg-[var(--accent-brand)] text-[var(--btn-primary-text)]"
                        : "hidden sm:inline tier-tag-static"
                    }`}
                  >
                    {isPrimaryNext ? "建議下一步" : item.badge}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] transition-colors" />
                </span>
              </div>
              <p className={`text-[11.5px] sm:text-[11.5px] leading-snug sm:leading-relaxed text-[var(--text-secondary)] ${isPrimaryNext ? "" : "line-clamp-2 sm:line-clamp-none"}`}>
                {item.reason}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
