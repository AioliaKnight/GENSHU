"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { TaiSuiRelation } from "./Year2027Stage";
import { buildTopics, Year2027Topics, type TopicCard } from "./Year2027Topics";
import { MascotBubble, MascotTrioChat, YEAR_MASCOTS, type YearMascotId } from "./Year2027Mascots";
import { Reveal } from "./Year2027Motion";
import { CASTING_LINES, INVITE_COPY, MONTH_RHYTHM, MONTH_THEME_JOIN, PLAIN_TITLES, pickCopy, shareCopy } from "./Year2027Copy";

const Year2027TaiSuiRing = dynamic(
  () => import("./Year2027Stage").then((mod) => mod.Year2027TaiSuiRing),
  { ssr: false }
);

/**
 * 2027 丁未流年免費查詢《安太歲，也看水逆》（綜合運用 A 門面＋C 雙曆骨架＋B 親戚三題）：
 * 把一年排進日子——十二格月曆哪月推進、哪月慢行，逐月一頁白話，
 * 可下載 ICS 把推進／慢行月寫進自己的行事曆。六件大事保留，
 * 人類圖與星座占星各有詳細章（九中心／通道／權威、三巨頭／宮位／逆行雷達），
 * 與六件大事同權重，不當附錄。真引擎並列標來源、不給未驗證分數，
 * 沖太歲只是其中一項資訊卡，不焦慮逼單。
 */

interface MonthItem {
  solarApprox: string;
  ganZhi: string;
  favorability: string;
  tip: string;
  ziweiMonthLabel: string;
  ziweiPalace: string;
  ziweiTone: string;
  ziweiVerdict: string;
  livingLabel: string;
  livingPct: number;
  hdChannels: number;
}

interface PalaceCell {
  branch: string;
  name: string;
  stars: string[];
  isYearly: boolean;
  isDecadal: boolean;
}

interface Year2027Result {
  name: string;
  zodiac: string;
  userZhi: string;
  birthYearGanZhi: string;
  dayMaster: string;
  dayElement: string;
  taiSuiStatus: string;
  taiSuiTypes: string[];
  taiSuiRelation: TaiSuiRelation;
  taiSuiGuidance: string;
  benMingGeneral: string;
  zhiNianGeneral: string;
  baziGanZhi: string;
  baziTenGods: string;
  baziFavorability: string;
  baziSummary: string;
  baziOpportunities: string;
  baziRisks: string;
  months: MonthItem[];
  ziweiPalace: string;
  ziweiMutagens: string[];
  ziweiDecadal: string;
  ziweiFlowStars: { name: string; palaceName: string; meaning: string }[];
  palaces: PalaceCell[];
  astroLines: string[];
  astroAspects: string[];
  nameRenGe: string;
  nameZongGe: string;
  nameSanCai: string;
  nameChars: { char: string; strokes: number; element: string }[];
  hdType: string;
  hdProfile: string;
  hdAuthority: string;
  hdStrategy: string;
  hdTransitLines: string[];
  hdSignature: string;
  hdNotSelf: string;
  hdProfileName: string;
  hdProfileExplain: string;
  hdAuthorityExplain: string;
  hdTypeGuide: string;
  hdDefinition: string;
  hdCenters: { key: string; name: string; defined: boolean; plain: string }[];
  hdChannels: { id: string; name: string; theme: string }[];
  hdMonthly: { month: string; channels: string[] }[];
  astroBigThree: { label: string; sign: string; plain: string }[];
  astroPlanets: { name: string; sign: string; house: number; role: string; plain: string }[];
  astroHouses: { house: number; theme: string; planets: string[] }[];
  jupiterHouse: number;
  saturnHouse: number;
  retroWindows: { planet: string; start: string; end: string; plain: string }[];
  jupiterLon: number;
  saturnLon: number;
  unknownTime: boolean;
  topics: TopicCard[];
}

const SIGNS = ["牡羊", "金牛", "雙子", "巨蟹", "獅子", "處女", "天秤", "天蠍", "射手", "摩羯", "水瓶", "雙魚"];
const ASPECTS: { angle: number; name: string }[] = [
  { angle: 0, name: "合相" },
  { angle: 60, name: "六合" },
  { angle: 90, name: "刑相" },
  { angle: 120, name: "拱相" },
  { angle: 180, name: "沖相" },
];
const ELEMENTS = ["木", "火", "土", "金", "水"] as const;
const ELEMENT_COLOR: Record<string, string> = {
  木: "var(--accent-brand)",
  火: "var(--accent-cinnabar)",
  土: "var(--accent-gold)",
  金: "var(--text-muted)",
  水: "var(--accent-brand)",
};
const GRID_BRANCHES = ["巳", "午", "未", "申", "辰", null, null, "酉", "卯", null, null, "戌", "寅", "丑", "子", "亥"];

const TAI_SUI_PLAIN: Record<string, { title: string; body: string }> = {
  值太歲: {
    title: "值太歲・本命年",
    body: "屬羊的你，今年與太歲同座。傳統說本命年宜定錨：大事先想清楚再動，作息與健康檢查排進日曆，把變動變成自己選的升級。",
  },
  沖太歲: {
    title: "沖太歲・正沖",
    body: "屬牛的你，今年與未太歲正沖，變動感通常最明顯——搬遷、換跑道、關係洗牌都常見。沖不是壞，是推力：主動微調、保守槓桿，反而常是翻身年。",
  },
  刑太歲: {
    title: "刑太歲・偏沖",
    body: "今年帶刑，摩擦多在合約、口舌與細節。重要合作白紙黑字，拍板前緩半拍，就能把大半麻煩擋在門外。",
  },
  害太歲: {
    title: "害太歲・人際微耗",
    body: "今年帶害，耗損多在人際的小摩擦。少捲入是非、重要訊息留文字紀錄，精力留給真正重要的人。",
  },
  破太歲: {
    title: "破太歲・細節損耗",
    body: "今年帶破，常見小破財與計畫反覆。預算留緩衝、備份做好，破口就只剩小洞。",
  },
  平順: {
    title: "今年不沖太歲",
    body: "你的生肖與 2027 未太歲沒有值、沖、刑、害、破的關係。歲運氣場相對平穩，按原定節奏推進就好——平穩年最適合把長期計畫往前推一格。",
  },
};

/** 白話層：結論先行、生活情境，術語收摺疊。判讀全來自真引擎欄位，不另造結論。 */
const PALACE_PLAIN: Record<string, { theme: string; life: string }> = {
  命宮: { theme: "自己", life: "題目回到你自己身上：想清楚要成為什麼樣的人，比急著證明給誰看重要。形象、習慣、方向，都值得重新排一次。" },
  兄弟宮: { theme: "手足與同儕", life: "朋友、同事、合夥人之間容易有事發生。誰值得深交、誰點頭之交就好，這一年會看得很清楚。" },
  夫妻宮: { theme: "伴侶與一對一關係", life: "重點在親密關係與重要合作。期待先談清楚、話說在前面，關係反而能往前走一步。" },
  子女宮: { theme: "孩子、作品與玩樂", life: "把心力留給孩子、創作，或一件讓你開心的事。產出與玩樂不是浪費，是充電。" },
  財帛宮: { theme: "收入與花錢方式", life: "錢的進出會比較有感。與其追快錢，不如把收入來源與花錢習慣排整齊——帳目清楚，心就安。" },
  疾厄宮: { theme: "身體與作息", life: "身體會用小訊號提醒你：睡眠、飲食、舊毛病，都排進日曆照顧。作息顧好，其他事才推得動。" },
  遷移宮: { theme: "外出、搬遷與新環境", life: "適合走出去：旅行、搬家、換城市、認識新圈子。離開熟悉的地方，反而看見新機會。" },
  僕役宮: { theme: "團隊與人脈", life: "靠人成事的一年：團隊與社群裡的人是關鍵。先對人好、分工講清楚，助力自己會來。" },
  官祿宮: { theme: "工作與事業", life: "工作是主舞台：職位、專案、名聲都容易有進展。交一件代表作，比到處應酬有效。" },
  田宅宮: { theme: "家與不動產", life: "安頓感來自家：整理住處、處理房子或家人事務。家裡穩了，外面的事就穩一半。" },
  福德宮: { theme: "心情與享受", life: "把日子過舒服一點：興趣、休息、精神生活都是正事。心情穩，判斷就穩。" },
  父母宮: { theme: "長輩、文書與靠山", life: "長輩、主管、文件合約的事會浮上來。禮數做足、文件看仔細，貴人常藏在長輩那一輩。" },
};
const DECISION_PLAIN: Record<string, { push: string; wait: string }> = {
  換工作: { push: "推進月適合投履歷、談條件、正式到職，面試官比較容易看見你的好。", wait: "慢行月先把作品與人脈備好，不要在情緒最低點裸辭。" },
  搬家: { push: "推進月適合簽約、入住、整理新家，搬遷的混亂比較快落定。", wait: "慢行月先看房比價、清掉舊物，合約條款逐條看。" },
  告白: { push: "推進月適合把話說出口、約第一次正式見面，對方比較接得住你的真心。", wait: "慢行月先當朋友相處，別在對方忙亂時逼答案。" },
  創業: { push: "推進月適合上線、開賣、談合作，第一批客人比較容易進門。", wait: "慢行月先做產品與現金流試算，別急著簽長約、租大辦公室。" },
  簽約: { push: "推進月適合拍板簽字，條件比較談得下來。", wait: "慢行月把條款帶回家看一晚，重要合約不當場簽。" },
};
const HD_PLAIN: Record<string, string> = {
  生產者: "你適合回應生活丟來的機會，身體有勁再投入，做喜歡的事最有續航力。",
  顯示生產者: "你速度快、能多線進行，先試了再調整方向，適合邊做邊修正。",
  投射者: "你適合看全局、給方向，等被邀請或被看見時出手，影響力最大。",
  顯示者: "你適合自己發起、自己開局，先知會身邊的人，阻力會小很多。",
  反映者: "你適合等一個月亮週期再做大決定，環境對了，答案自己會浮出來。",
};
const CENTER_PLAIN: Record<string, { name: string; plain: string }> = {
  head: { name: "頭腦中心", plain: "靈感與疑問的源頭。定義的人自己會冒出問題，開放的人容易被別人的問題牽著跑。" },
  ajna: { name: "邏輯中心", plain: "思考與整理概念的地方。定義的人有自己固定的想法，開放的人想法彈性、適合多聽多看。" },
  throat: { name: "喉嚨中心", plain: "說話與行動的出口。定義的人說話有自己固定的方式，開放的人看場合說話、適合先聽再說。" },
  g: { name: "G 中心（方向與愛）", plain: "方向感與自我認同。定義的人知道自己要去哪，開放的人在對的環境與人身邊方向就清楚。" },
  heart: { name: "意志中心", plain: "承諾與自我價值。定義的人說到做到，開放的人不必用證明自己來換認可。" },
  spleen: { name: "直覺中心", plain: "當下的生存直覺與健康感。定義的人直覺穩定，開放的人容易抓著不健康的人事物不放，要練習放手。" },
  solarPlexus: { name: "情緒中心", plain: "情緒波浪的來源。定義的人情緒有自己的波，重要決定等波平；開放的人容易吸收別人的情緒。" },
  sacral: { name: "薦骨中心", plain: "生命力與工作續航。定義的人做喜歡的事越做越有勁，開放的人要留休息、別硬撐產量。" },
  root: { name: "根部中心", plain: "壓力與動力的源頭。定義的人自己會找事做，開放的人容易被外界催促牽著跑，要分清誰的急。" },
};
const HOUSE_PLAIN: Record<number, string> = {
  1: "自己與形象", 2: "收入與價值觀", 3: "學習、溝通與手足", 4: "家與根基",
  5: "戀愛、玩樂與創作", 6: "工作日常與健康", 7: "伴侶與合作", 8: "共享資源與深層轉化",
  9: "遠行、進修與信念", 10: "事業與名聲", 11: "朋友、社群與願望", 12: "休息、幕後與內在整理",
};
const ELEMENT_PLAIN: Record<string, string> = {
  木: "日主屬木，像樹。丁火洩木、未土耗木，這一年把力氣收在少數重要的事上，別四處開枝散葉。",
  火: "日主屬火，與丁未年同氣。火勢旺、表現欲強，適合被看見；留意燥熱與衝動，先睡飽再拍板。",
  土: "日主屬土，未土是同伴、丁火來生你。根基感強的一年，置產、定居、長期計畫都適合落實。",
  金: "日主屬金，土生金、火鍛金。像被打磨的一年：壓力裡出形狀，專業與名聲容易被鍛出來。",
  水: "日主屬水，火土之年節奏受制。低調蓄力、學習布局，大動作等推進月再出手。",
};
function palacePlain(name: string) {
  return PALACE_PLAIN[name] ?? PALACE_PLAIN[`${name}宮`] ?? { theme: name, life: "今年這個領域會比較有感，留意生活裡對應的人與事，順勢調整就好。" };
}
function monthPlain(m: MonthItem, index = 0): string {
  const key = m.favorability === "旺運" ? "旺運" : m.favorability === "宜守" ? "宜守" : "日常";
  const base = pickCopy(MONTH_RHYTHM[key], index);
  const join = pickCopy(MONTH_THEME_JOIN, index + 1);
  return `${base}${join(palacePlain(m.ziweiPalace).theme)}`;
}
function PlainBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-brand)] bg-[var(--bg-page)] px-4 py-4 text-left sm:px-5">
      <p className="text-[12px] font-medium tracking-[0.24em] text-[var(--accent-brand)]">{title}</p>
      <div className="mt-2.5 max-w-[36em] space-y-3 text-[15.5px] leading-[1.85] text-[var(--text-secondary)]">{children}</div>
    </div>
  );
}

function signOf(longitude: number): string {
  return SIGNS[Math.floor((((longitude % 360) + 360) % 360) / 30)];
}

function favorColor(favorability: string): string {
  if (favorability === "旺運") return "var(--accent-cinnabar)";
  if (favorability === "宜守") return "var(--accent-gold)";
  return "var(--accent-brand)";
}

function ChapterHead({ mark, eyebrow, title }: { mark: string; eyebrow: string; title: string }) {
  return (
    <Reveal className="relative">
      <span
        aria-hidden="true"
        className="font-serif-editorial pointer-events-none absolute -top-7 right-0 select-none text-[92px] font-semibold leading-none text-[var(--accent-brand)] opacity-[0.09]"
      >
        {mark}
      </span>
      <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">{eyebrow}</p>
      <h3 className="font-serif-editorial mt-2 max-w-[20em] text-pretty text-[26px] font-medium leading-[1.45]">{title}</h3>
      <span aria-hidden="true" className="mt-4 block h-[2px] w-10 bg-[var(--accent-gold-ornament)]" />
    </Reveal>
  );
}

/** 五行生剋圖：丁火、未土是今年的主角，你的日主站在哪一格 */
function ElementChart({ dayElement }: { dayElement: string }) {
  const cx = 160;
  const cy = 150;
  const r = 104;
  const point = (i: number, radius: number) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
  };
  return (
    <svg viewBox="0 0 320 300" role="img" aria-label={`五行生剋圖：2027 丁火未土，你的日主屬${dayElement}`} className="mx-auto w-full max-w-[320px]">
      {ELEMENTS.map((_, i) => {
        const from = point(i, r);
        const to = point((i + 1) % 5, r);
        return (
          <line key={`gen-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--accent-brand)" strokeWidth="1.6" opacity="0.55" />
        );
      })}
      {ELEMENTS.map((_, i) => {
        const from = point(i, r);
        const to = point((i + 2) % 5, r);
        return (
          <line key={`ctl-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--accent-gold-ornament)" strokeWidth="1" strokeDasharray="3 6" opacity="0.65" />
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="13" letterSpacing="4" fill="var(--text-muted)">丁未</text>
      <text x={cx} y={cy + 16} textAnchor="middle" fontSize="12" fill="var(--text-muted)">火生土</text>
      {ELEMENTS.map((element, i) => {
        const p = point(i, r);
        const isYear = element === "火" || element === "土";
        const isDay = element === dayElement;
        return (
          <g key={element}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isYear || isDay ? 27 : 21}
              fill={isYear ? ELEMENT_COLOR[element] : "var(--bg-card)"}
              stroke={isDay ? "var(--accent-gold-ornament)" : "var(--border-subtle)"}
              strokeWidth={isDay ? 3 : 1}
            />
            <text
              x={p.x}
              y={p.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="18"
              fontWeight="600"
              fill={isYear ? "var(--seal-paper)" : "var(--text-main)"}
            >
              {element}
            </text>
            <text x={p.x} y={p.y + 42} textAnchor="middle" fontSize="12" fill="var(--text-muted)">
              {element === "火" ? "丁火・流年干" : element === "土" ? "未土・流年支" : isDay ? "你的日主" : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function OrbitChart({ jupiterLon, saturnLon }: { jupiterLon: number; saturnLon: number }) {
  const point = (lon: number, r: number) => {
    const a = ((lon - 90) * Math.PI) / 180;
    return { x: 160 + r * Math.cos(a), y: 160 + r * Math.sin(a) };
  };
  const j = point(jupiterLon, 118);
  const s = point(saturnLon, 88);
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={`2027 年中木星在${signOf(jupiterLon)}座、土星在${signOf(saturnLon)}座的黃道位置`} className="mx-auto w-full max-w-[320px]">
      <circle cx="160" cy="160" r="148" fill="none" stroke="var(--border-subtle)" />
      <circle cx="160" cy="160" r="118" fill="none" stroke="var(--accent-gold-ornament)" strokeDasharray="2 7" opacity="0.8" />
      <circle cx="160" cy="160" r="88" fill="none" stroke="var(--accent-brand)" opacity="0.4" />
      {SIGNS.map((sign, i) => {
        const a = ((i * 30 + 15 - 90) * Math.PI) / 180;
        const edge = ((i * 30 - 90) * Math.PI) / 180;
        return (
          <g key={sign}>
            <line x1={160 + 88 * Math.cos(edge)} y1={160 + 88 * Math.sin(edge)} x2={160 + 148 * Math.cos(edge)} y2={160 + 148 * Math.sin(edge)} stroke="var(--border-subtle)" />
            <text x={160 + 134 * Math.cos(a)} y={160 + 134 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fontSize="11.5" fill="var(--text-muted)">
              {sign}
            </text>
          </g>
        );
      })}
      <circle cx="160" cy="160" r="5" fill="var(--accent-cinnabar)" />
      <circle cx={j.x} cy={j.y} r="9" fill="var(--accent-gold)" />
      <text x={j.x} y={j.y - 16} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--text-main)">木星</text>
      <circle cx={s.x} cy={s.y} r="7" fill="var(--accent-brand)" />
      <text x={s.x} y={s.y + 22} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--text-main)">土星</text>
    </svg>
  );
}


const DECISIONS = ["換工作", "搬家", "告白", "創業", "簽約"] as const;

function favorLabel(favorability: string): string {
  return favorability === "旺運" ? "推進月" : favorability === "宜守" ? "慢行月" : "日常月";
}

/** 流年年曆總覽：十二格月曆，朱砂推進、青瓷日常、金慢行，一格一月 */
function CalendarGrid({ months }: { months: MonthItem[] }) {
  return (
    <ol aria-label="2027 流年年曆總覽" className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-1.5 text-left sm:grid-cols-4">
      {months.map((m, i) => (
        <Reveal
          as="li"
          key={`${m.solarApprox}-${m.ganZhi}`}
          delay={(i % 4) * 70}
          className="border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-3"
        >
          <span aria-hidden="true" className="-mx-3 -mt-3 mb-3 block h-[3px]" style={{ background: favorColor(m.favorability) }} />
          <p className="font-serif-editorial text-[19px] font-medium leading-none">
            {m.solarApprox.replace(/[^0-9]/g, "")}
            <span className="ml-0.5 text-[12px] font-medium text-[var(--text-muted)]">月</span>
          </p>
          <p className="mt-1.5 text-[12px] tracking-wide" style={{ color: favorColor(m.favorability) }}>
            {favorLabel(m.favorability)}
          </p>
          <p className="mt-1 text-[12px] leading-snug text-[var(--text-muted)]">
            {m.ganZhi}・{palacePlain(m.ziweiPalace).theme}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

const DUTY_ORDER: YearMascotId[] = ["shuhe", "xuanhu", "yaoni"];

/** 逐月年曆頁：左日期、右白話，三靈獸輪值陪你一頁一頁翻 */
function MonthCalendar({ months }: { months: MonthItem[] }) {
  return (
    <ol aria-label="逐月年曆" className="mt-6 space-y-0">
      {months.map((m, i) => {
        const duty = YEAR_MASCOTS[DUTY_ORDER[i % 3]];
        return (
        <Reveal as="li" key={`${m.solarApprox}-${m.ganZhi}`} delay={(i % 3) * 60} className="flex gap-4 border-t border-[var(--border-subtle)] py-5 sm:gap-6">
          <div className="w-16 shrink-0 text-center">
            <p className="font-serif-editorial text-[34px] font-medium leading-none">
              {m.solarApprox.replace(/[^0-9]/g, "")}
            </p>
            <p className="mt-1 text-[12px] tracking-[0.2em] text-[var(--text-muted)]">{m.ganZhi}月</p>
            <span
              aria-hidden="true"
              className="mx-auto mt-2 block h-2 w-2 rounded-full"
              style={{ background: favorColor(m.favorability) }}
            />
          </div>
          <div className="min-w-0">
            <p className="font-serif-editorial text-[16px] font-medium">
              {m.solarApprox}・{favorLabel(m.favorability)}
              <span className="ml-2 text-[13px] font-normal text-[var(--text-muted)]">
                紫微流月・{m.ziweiPalace}｜活盤{m.livingLabel}
                {m.hdChannels ? `｜人類圖接通 ${m.hdChannels} 條通道` : ""}
              </span>
            </p>
            <div className="mt-2 flex items-start gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={duty.src} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 object-contain" />
              <p className="max-w-[34em] text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                <span className="font-medium text-[var(--accent-brand)]">{duty.name}值日：</span>
                {monthPlain(m, i)}
              </p>
            </div>
          </div>
        </Reveal>
        );
      })}
    </ol>
  );
}

export function Year2027Tool() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [result, setResult] = useState<Year2027Result | null>(null);
  const [casting, setCasting] = useState(-1);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const riverRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const pendingReveal = useRef<(() => void) | null>(null);
  const [riverSeen, setRiverSeen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [decision, setDecision] = useState<string>("換工作");
  const [focusTopic, setFocusTopic] = useState<string | null>(null);
  const [faction, setFaction] = useState<string | null>(null);
  const [shareTone, setShareTone] = useState<"playful" | "serious" | "invite">("playful");
  const [inviteCopied, setInviteCopied] = useState(false);

  useEffect(() => {
    const el = riverRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRiverSeen(true); },
      { rootMargin: "-30% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [result]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const validName = name.trim().length >= 1 && name.trim().length <= 24;
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  const ritualStep = !validName ? 0 : !validDate ? 1 : 2;
  const RITUAL_STEPS = ["寫名字", "定生辰", "翻開年曆"];
  const busy = casting >= 0;

  async function runQuery() {
    if (!validName || !validDate || busy) return;
    setError("");
    setResult(null);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCasting(0);
    try {
      const [
        { calculateBazi },
        { calculateZiWei },
        { calculateZiWeiMonthlyHoroscope },
        natal,
        { analyzeNameology },
        hd,
        multi,
        livingEngine,
        forecast,
      ] = await Promise.all([
        import("@/lib/engines/baziEngine"),
        import("@/lib/engines/ziweiEngine"),
        import("@/lib/engines/ziweiHoroscopeEngine"),
        import("@/lib/engines/natalChartEngine"),
        import("@/lib/engines/nameologyEngine"),
        import("@/lib/engines/humanDesignEngine"),
        import("@/lib/engines/multiSystemEngine"),
        import("@/lib/engines/living-chart/computationalMetaphysicsEngine"),
        import("@/lib/engines/living-chart/predictiveForecastEngine"),
      ]);
      const input = { date, time: time || "12:00", gender, unknownTime: !time, targetYear: 2027 };
      const bazi = calculateBazi(input);
      const ziwei = calculateZiWei(input);
      const horoscope = calculateZiWeiMonthlyHoroscope(ziwei, gender);
      const chart = natal.calculateNatalChart(input);
      const nameology = analyzeNameology(name.trim(), undefined, bazi.dayMaster.xiYong, bazi.dayMaster.jiShen, bazi.zodiac);
      const hdNatal = hd.calculateHumanDesign(input);
      // 活盤曲線：統一分析＋十脈先驗＋五軌校準，逐月取月中主河相對平常一天
      const analysis = multi.runUnifiedAnalysis({ ...input, name: name.trim() });
      const living = livingEngine.computeBayesianLivingChart(
        livingEngine.extractTenSystemPriorVector(analysis),
        {}
      );
      const cosinor = livingEngine.fitCosinorRhythm([]);
      const livingMonthly = Array.from({ length: 12 }, (_, i) => {
        const bundle = forecast.buildPredictiveForecastBundle({
          analysis,
          living,
          cosinor,
          verifications: {},
          baseDate: new Date(2027, i, 15, 12, 0, 0),
        });
        return bundle.timeline[0]?.mainRiverPct ?? 50;
      });
      const hdMonthly = Array.from({ length: 12 }, (_, i) => {
        const t = hd.calculateHumanDesignTransits(hdNatal, new Date(2027, i, 15, 12, 0, 0));
        return t.ephemeralChannels.length;
      });
      const hdMonthlyDetail = Array.from({ length: 12 }, (_, i) => {
        const t = hd.calculateHumanDesignTransits(hdNatal, new Date(2027, i, 15, 12, 0, 0));
        return { month: `${i + 1}月`, channels: t.ephemeralChannels.map((c) => c.channel.name).slice(0, 3) };
      });
      const hdTransitLines = [0, 6, 11].map((i) => {
        const t = hd.calculateHumanDesignTransits(hdNatal, new Date(2027, i, 15, 12, 0, 0));
        const sun = t.transitActivations[0];
        const channels = t.ephemeralChannels.map((c) => c.channel.name).slice(0, 2).join("、");
        return `${i + 1} 月中太陽行運第 ${sun?.gate ?? "-"} 閘門${channels ? `，接通 ${channels}` : "，無限定接通通道"}`;
      });

      const astroLines: string[] = [];
      const astroAspects: string[] = [];
      const midLons: Record<string, number> = {};
      for (const [body, label] of [["Jupiter", "木星"], ["Saturn", "土星"]] as const) {
        const jan = natal.getGeocentricLongitude(body, new Date("2027-01-15T12:00:00+08:00"));
        const mid = natal.getGeocentricLongitude(body, new Date("2027-07-01T12:00:00+08:00"));
        const dec = natal.getGeocentricLongitude(body, new Date("2027-12-15T12:00:00+08:00"));
        midLons[body] = mid;
        astroLines.push(
          signOf(jan) === signOf(dec)
            ? `${label}全年行經${signOf(mid)}座`
            : `${label}年初在${signOf(jan)}座，年內移入${signOf(dec)}座`
        );
        for (const planet of chart.planets) {
          let diff = Math.abs(((mid - planet.longitude) % 360 + 360) % 360);
          if (diff > 180) diff = 360 - diff;
          for (const aspect of ASPECTS) {
            const orb = Math.abs(diff - aspect.angle);
            if (orb <= 6) {
              astroAspects.push(`行運${label}與本命${planet.name}${aspect.name}（容許度 ${orb.toFixed(1)}°）`);
            }
          }
        }
      }

      // 2027 逆行雷達：以星曆黃經日速實算水金火逆行窗口，翻成回頭整理期
      const retroWindows: Year2027Result["retroWindows"] = [];
      for (const [body, label, domain] of [["Mercury", "水星", "合約、訊息與交通"], ["Venus", "金星", "感情與花錢"], ["Mars", "火星", "行動與脾氣"]] as const) {
        const speeds: { day: number; retro: boolean }[] = [];
        for (let day = 0; day < 365; day += 2) {
          const d1 = new Date(2027, 0, 1 + day, 12, 0, 0);
          const d2 = new Date(2027, 0, 3 + day, 12, 0, 0);
          const diff = ((natal.getGeocentricLongitude(body, d2) - natal.getGeocentricLongitude(body, d1) + 540) % 360) - 180;
          speeds.push({ day, retro: diff < 0 });
        }
        let winStart: number | null = null;
        const fmt = (day: number) => {
          const d = new Date(2027, 0, 1 + day);
          return `${d.getMonth() + 1}/${d.getDate()}`;
        };
        for (let i = 0; i <= speeds.length; i += 1) {
          const retro = i < speeds.length && speeds[i].retro;
          if (retro && winStart === null) winStart = speeds[i].day;
          if (!retro && winStart !== null) {
            const endDay = i > 0 ? speeds[i - 1].day + 2 : winStart;
            retroWindows.push({
              planet: label,
              start: fmt(winStart),
              end: fmt(Math.min(endDay, 364)),
              plain: `${label}逆行，${domain}適合回頭檢查、重談與整理，不適合硬衝新約。`,
            });
            winStart = null;
          }
        }
      }

      const annual = bazi.annualTransit;
      const taiSui = bazi.daoistProfile?.taiSui;
      const taiSuiTypes = taiSui?.fanTaiSuiTypes ?? [];
      const relation: TaiSuiRelation = taiSuiTypes.some((t) => t.includes("沖太歲"))
        ? "沖"
        : taiSuiTypes.some((t) => t.includes("值太歲") || t.includes("自刑"))
          ? "值"
          : taiSuiTypes.some((t) => t.includes("刑太歲"))
            ? "刑"
            : taiSuiTypes.some((t) => t.includes("害太歲"))
              ? "害"
              : taiSuiTypes.some((t) => t.includes("破太歲"))
                ? "破"
                : "平順";

      // 六件大事：戀愛金錢事業健康家庭學習，三系統證據並列
      const ascIdx = Math.max(0, SIGNS.indexOf((chart.ascendantSign ?? "").replace(/座$/, "")));
      const topicAstro = (["Venus", "Mars", "Jupiter", "Saturn"] as const).map((body) => {
        const label = { Venus: "金星", Mars: "火星", Jupiter: "木星", Saturn: "土星" }[body];
        const lon = natal.getGeocentricLongitude(body, new Date("2027-07-01T12:00:00+08:00"));
        const signIdx = Math.floor((((lon % 360) + 360) % 360) / 30);
        const aspects: string[] = [];
        for (const planet of chart.planets.filter((p) => ["太陽", "月亮", "金星", "火星"].some((n) => p.name.includes(n)))) {
          let diff = Math.abs(((lon - planet.longitude) % 360 + 360) % 360);
          if (diff > 180) diff = 360 - diff;
          for (const aspect of ASPECTS) {
            const orb = Math.abs(diff - aspect.angle);
            if (orb <= 5) aspects.push(`行運${label}與本命${planet.name.replace(/℞/g, "")}${aspect.name}（容許度 ${orb.toFixed(1)}°）`);
          }
        }
        return { label, sign: SIGNS[signIdx], house: ((signIdx - ascIdx + 12) % 12) + 1, aspects: aspects.slice(0, 2) };
      });
      const topics = buildTopics({
        gender,
        annualGanTenGod: annual?.ganTenGod ?? "",
        annualZhiTenGod: annual?.zhiTenGod ?? "",
        favorability: annual?.favorability ?? "",
        spouseTenGod: bazi.pillars[2]?.hiddenStems?.[0]?.tenGod ?? "比肩",
        shenShaNames: (bazi.shenSha ?? []).map((s: { name: string }) => s.name),
        months: (annual?.monthlyRhythm ?? []).map((m, i) => ({
          solarApprox: m.solarApprox,
          ganTenGod: m.ganTenGod,
          zhiTenGod: m.zhiTenGod ?? "",
          shenShaTags: m.shenShaTags ?? [],
          ziweiPalace: horoscope.months[i]?.palaceName ?? "",
          favorability: m.favorability,
          domain: m.domainScores,
        })),
        palaces: ziwei.palaces.map((p) => ({ name: p.name, stars: p.majorStars.map((s) => s.name) })),
        mutagens: ziwei.targetYearInfo.yearlyMutagens,
        flowStars: horoscope.flowStars.map((s) => ({ name: s.name, palaceName: s.palaceName })),
        yearlyPalace: ziwei.targetYearInfo.yearlyPalace,
        astro: topicAstro,
      });

      const computed: Year2027Result = {
        name: name.trim(),
        zodiac: bazi.zodiac,
        userZhi: bazi.pillars[0]?.zhi ?? "",
        birthYearGanZhi: taiSui?.birthYearGanZhi ?? bazi.pillars[0]?.ganZhi ?? "",
        dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
        dayElement: bazi.dayMaster.element,
        taiSuiStatus: taiSui?.status ?? "",
        taiSuiTypes,
        taiSuiRelation: relation,
        taiSuiGuidance: taiSui?.guidance ?? "",
        benMingGeneral: taiSui?.benMingGeneral ?? "",
        zhiNianGeneral: taiSui?.zhiNianGeneral ?? "",
        baziGanZhi: annual?.ganZhi ?? "丁未",
        baziTenGods: annual ? `天干${annual.ganTenGod}、地支${annual.zhiTenGod}` : "",
        baziFavorability: annual?.favorability ?? "",
        baziSummary: (annual?.summary ?? "").replace(/（\d+分）/g, ""),
        baziOpportunities: annual?.opportunities ?? "",
        baziRisks: annual?.risks ?? "",
        months: (annual?.monthlyRhythm ?? []).map((m, i) => {
          const zm = horoscope.months[i];
          const pct = livingMonthly[i] ?? 50;
          return {
            solarApprox: m.solarApprox,
            ganZhi: m.ganZhi,
            favorability: m.favorability,
            tip: m.tip,
            ziweiMonthLabel: zm?.monthLabel ?? "",
            ziweiPalace: zm?.palaceName ?? "",
            ziweiTone: zm?.tone ?? "",
            ziweiVerdict: zm?.verdict ?? "",
            livingLabel: pct >= 58 ? "推進" : pct <= 42 ? "慢行" : "日常",
            livingPct: pct,
            hdChannels: hdMonthly[i] ?? 0,
          };
        }),
        ziweiPalace: ziwei.targetYearInfo.yearlyPalace,
        ziweiMutagens: ziwei.targetYearInfo.yearlyMutagens,
        ziweiDecadal: ziwei.targetYearInfo.decadalPalace,
        ziweiFlowStars: horoscope.flowStars.map((s) => ({ name: s.name, palaceName: s.palaceName, meaning: s.meaning })),
        palaces: ziwei.palaces.map((p) => ({
          branch: p.earthlyBranch,
          name: p.name,
          stars: p.majorStars.map((s) => s.name).slice(0, 3),
          isYearly: p.name === ziwei.targetYearInfo.yearlyPalace,
          isDecadal: p.name === ziwei.targetYearInfo.decadalPalace,
        })),
        astroLines,
        astroAspects: astroAspects.slice(0, 6),
        jupiterLon: midLons.Jupiter ?? 0,
        saturnLon: midLons.Saturn ?? 0,
        nameRenGe: `${nameology.fiveGrids.renGe.num} 數・屬${nameology.fiveGrids.renGe.element}`,
        nameZongGe: `${nameology.fiveGrids.zongGe.num} 數・屬${nameology.fiveGrids.zongGe.element}`,
        nameSanCai: nameology.sanCaiFlow ? `${nameology.sanCai}・${nameology.sanCaiFlow.relation}` : nameology.sanCai,
        nameChars: nameology.charBreakdown.map((c) => ({ char: c.char, strokes: c.strokes, element: c.element })),
        hdType: hdNatal.type,
        hdProfile: hdNatal.profile,
        hdAuthority: hdNatal.authority,
        hdStrategy: hdNatal.strategy,
        hdTransitLines,
        hdSignature: hdNatal.signature,
        hdNotSelf: hdNatal.notSelf,
        hdProfileName: hdNatal.profileName,
        hdProfileExplain: hdNatal.profileExplain,
        hdAuthorityExplain: hdNatal.authorityExplain,
        hdTypeGuide: hdNatal.typePlainGuide,
        hdDefinition: hdNatal.definition,
        hdCenters: Object.entries(CENTER_PLAIN).map(([key, v]) => ({
          key,
          name: v.name,
          defined: hdNatal.definedCenters.includes(key as (typeof hdNatal.definedCenters)[number]),
          plain: v.plain,
        })),
        hdChannels: hdNatal.channels.map((c) => ({ id: c.id, name: c.name, theme: c.theme })),
        hdMonthly: hdMonthlyDetail,
        astroBigThree: [
          { label: "太陽", sign: chart.sunSign, plain: "你想成為誰、生命力放在哪裡。" },
          { label: "月亮", sign: chart.moonSign, plain: "私下需要什麼才安心，情緒怎麼被照顧。" },
          { label: "上升", sign: chart.ascendantSign, plain: "別人第一眼看到的你，也是你走進新環境的方式。" },
        ],
        astroPlanets: chart.planets.slice(0, 7).map((p) => ({
          name: p.name.replace(/℞/g, ""),
          sign: p.sign,
          house: p.house,
          role:
            p.key === "Mercury" ? "怎麼想、怎麼說" :
            p.key === "Venus" ? "愛與錢的品味" :
            p.key === "Mars" ? "行動與脾氣" :
            p.key === "Jupiter" ? "擴張與機會" :
            p.key === "Saturn" ? "責任與考驗" :
            p.key === "Sun" ? "核心自我" : "情緒需求",
          plain: p.plainMeaning,
        })),
        astroHouses: Array.from({ length: 12 }, (_, i) => ({
          house: i + 1,
          theme: HOUSE_PLAIN[i + 1],
          planets: chart.planets.filter((p) => p.house === i + 1).map((p) => p.name.replace(/℞/g, "")),
        })),
        jupiterHouse: ((Math.floor((((midLons.Jupiter ?? 0) % 360) + 360) % 360 / 30) - ascIdx + 12) % 12) + 1,
        saturnHouse: ((Math.floor((((midLons.Saturn ?? 0) % 360) + 360) % 360 / 30) - ascIdx + 12) % 12) + 1,
        retroWindows,
        unknownTime: !time,
        topics,
      };

      const reveal = () => {
        pendingReveal.current = null;
        setCasting(-1);
        setResult(computed);
        requestAnimationFrame(() =>
          resultRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
        );
      };
      if (reduced) {
        reveal();
      } else {
        pendingReveal.current = () => {
          timers.current.forEach((t) => window.clearTimeout(t));
          timers.current = [];
          reveal();
        };
        timers.current.push(window.setTimeout(() => setCasting(1), 450));
        timers.current.push(window.setTimeout(() => setCasting(2), 900));
        timers.current.push(window.setTimeout(() => setCasting(3), 1350));
        timers.current.push(window.setTimeout(() => setCasting(4), 1800));
        timers.current.push(window.setTimeout(reveal, 2250));
      }
    } catch {
      setCasting(-1);
      setError("查詢沒有完成，請確認出生日期後再試一次。");
    }
  }

  function downloadIcs() {
    if (!result) return;
    const pad = (n: number) => String(n).padStart(2, "0");
    const events: string[] = [];
    const pushEvent = (month: number, day: number, title: string, desc: string) => {
      events.push(
        ["BEGIN:VEVENT", `UID:genshu-2027-${month}-${day}-${events.length}@genshu.app`,
         `DTSTART;VALUE=DATE:2027${pad(month)}${pad(day)}`, `SUMMARY:${title}`,
         `DESCRIPTION:${desc}`, "END:VEVENT"].join("\r\n")
      );
    };
    pushEvent(2, 4, "立春・丁未年交棒", "2027 流年正式交棒，生肖以立春換年。安太歲也看水逆 https://www.genshu.app/2027");
    // 天赦日 2027 六天：老一輩說適合重新開始（傳統曆書口徑，不賣不代辦）
    ([[2,28],[4,29],[5,15],[7,14],[9,26],[12,11]] as const).forEach(([m,d]) =>
      pushEvent(m, d, "天赦日・適合重新開始", "一年六次准你重來的日子：重開一件事、先跟自己和解。GENSHU 不賣化解商品。"));
    result.months.forEach((m, i) => {
      const month = i + 1;
      if (m.favorability === "旺運") pushEvent(month, 1, `推進月・${m.solarApprox}`, `${monthPlain(m, month - 1)} 節奏參考，不保證結果。`);
      if (m.favorability === "宜守") pushEvent(month, 1, `慢行月・${m.solarApprox}`, `${monthPlain(m, month - 1)} 節奏參考，不保證結果。`);
    });
    result.retroWindows.forEach((w) => {
      const [mm, dd] = w.start.split("/").map(Number);
      if (mm && dd) pushEvent(mm, dd, `${w.planet}逆行・回頭整理期（至 ${w.end}）`, w.plain);
    });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GENSHU//2027 Year Calendar//ZH-TW", ...events, "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.download = "genshu-2027-calendar.ics";
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadShareCard() {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // 墨金海報
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = "rgb(166,126,62)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 1008, 1278);
    ctx.beginPath();
    ctx.arc(850, 330, 200, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([3, 14]);
    ctx.beginPath();
    ctx.arc(850, 330, 168, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgb(220,96,70)";
    ctx.beginPath();
    ctx.arc(850, 130, 13, 0, Math.PI * 2);
    ctx.fill();
    // 山稜與金河
    ctx.fillStyle = "rgba(60,110,103,0.55)";
    ctx.beginPath();
    ctx.moveTo(0, 1080);
    ctx.bezierCurveTo(280, 960, 520, 1060, 1080, 940);
    ctx.lineTo(1080, 1350);
    ctx.lineTo(0, 1350);
    ctx.fill();
    ctx.strokeStyle = "rgb(223,199,154)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(60, 1240);
    ctx.bezierCurveTo(360, 1120, 640, 1200, 1020, 1060);
    ctx.stroke();
    ctx.fillStyle = "rgb(20,19,17)";
    ctx.font = "600 280px Georgia, serif";
    ctx.fillText("2027", 90, 420);
    ctx.fillStyle = "rgb(20,19,17)";
    ctx.font = "600 66px 'Noto Serif TC', serif";
    ctx.fillText(`${result.name}・安太歲，也看水逆`, 96, 560);
    ctx.font = "600 54px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.fillText(yearLabel, 96, 660);
    ctx.font = "42px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.fillText(`紫微流年命宮行入${result.ziweiPalace}・${result.astroLines[0] ?? ""}`, 96, 760);
    ctx.fillText(`屬${result.zodiac}・${result.taiSuiTypes.length ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、") : "今年不沖太歲"}`, 96, 840);
    ctx.fillStyle = "rgb(130,96,45)";
    ctx.font = "600 44px Georgia, serif";
    ctx.fillText("G E N S H U", 96, 1000);
    ctx.font = "36px 'Noto Serif TC', serif";
    ctx.fillText("東邊怎麼說，西邊怎麼說，你自己決定", 96, 1070);
    result.months.forEach((m, i) => {
      ctx.fillStyle = m.favorability === "旺運" ? "rgb(220,96,70)" : m.favorability === "宜守" ? "rgb(166,126,62)" : "rgb(58,109,102)";
      ctx.beginPath();
      ctx.arc(120 + i * 62, 950, 16, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "rgb(178,58,36)";
    ctx.fillRect(920, 1120, 96, 96);
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.font = "600 34px 'Noto Serif TC', serif";
    ctx.fillText("玄樞", 934, 1162);
    ctx.fillText("之印", 934, 1204);
    const link = document.createElement("a");
    link.download = "genshu-2027.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function copyShareText() {
    if (!result) return;
    const tm = (fav: string) => result.months.filter((m) => m.favorability === fav).map((m) => m.solarApprox).join("、");
    const push = tm("旺運") || "日常月居多";
    const slow = tm("宜守") || "無明顯慢行月";
    const tai = result.taiSuiTypes.length
      ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、")
      : "不沖太歲";
    const seed = result.zodiac.charCodeAt(0) + push.length;
    const text = shareCopy(shareTone, seed, { zodiac: result.zodiac, yearLabel, tai, push, slow });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  async function copyInviteText() {
    const text = pickCopy(INVITE_COPY, new Date().getDate());
    try {
      await navigator.clipboard.writeText(text);
      setInviteCopied(true);
      window.setTimeout(() => setInviteCopied(false), 2400);
    } catch {
      setInviteCopied(false);
    }
  }

  const wangMonths = result?.months.filter((m) => m.favorability === "旺運").length ?? 0;
  const shouMonths = result?.months.filter((m) => m.favorability === "宜守").length ?? 0;
  const yearLabel = !result
    ? ""
    : wangMonths >= 4
      ? "推進月多的一年"
      : shouMonths >= 5
        ? "慢行月多的一年"
        : "推進與慢行交錯的一年";
  const favMonths = (fav: string) =>
    result?.months.filter((m) => m.favorability === fav).map((m) => m.solarApprox).join("、") ?? "";
  const decisionMonths = result
    ? result.months.filter(
        (m) => m.favorability === "旺運" || (m.favorability !== "宜守" && m.livingLabel === "推進")
      )
    : [];
  const stage = result ? (riverSeen ? 3 : 2) : 1;
  const STAGES = ["入場", "起盤", "年曆", "詳細章"];

  const agreeMonths = result?.months.filter((m) => m.favorability === "旺運" && m.livingLabel === "推進") ?? [];
  const cautionMonths = result?.months.filter((m) => m.favorability === "宜守" && m.livingLabel === "慢行") ?? [];
  const mainPalace = result ? palacePlain(result.ziweiPalace) : null;
  const taiSuiPlain =
    result && result.taiSuiTypes.length
      ? TAI_SUI_PLAIN[result.taiSuiTypes[0].includes("自刑") ? "值太歲" : result.taiSuiTypes[0].slice(0, 3)] ?? TAI_SUI_PLAIN["平順"]
      : TAI_SUI_PLAIN["平順"];

  return (
    <div className="space-y-14 [&_p]:text-pretty">
      {/* 四關輕提示：不搶主角 */}
      <nav
        aria-label="閱讀進度"
        className="sticky top-[68px] z-20 -mx-1 flex items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 shadow-[0_10px_30px_-18px_var(--accent-brand)]"
      >
        {STAGES.map((label, i) => (
          <span key={label} className="flex items-center gap-1">
            <span
              aria-current={i === stage ? "step" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] transition-colors duration-300 ${
                i === stage
                  ? "bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]"
                  : i < stage
                    ? "text-[var(--accent-brand)]"
                    : "text-[var(--text-muted)]"
              }`}
            >
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${i <= stage ? "bg-current" : "bg-[var(--border-subtle)]"}`} />
              {label}
            </span>
            {i < STAGES.length - 1 ? <span aria-hidden="true" className="h-px w-3 bg-[var(--border-subtle)]" /> : null}
          </span>
        ))}
      </nav>
      {/* 起盤 */}
      <section aria-label="免費查詢 2027 流年" className="pt-14">
        <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">起盤</p>
        <h2 className="font-serif-editorial mt-2 text-[28px] font-medium leading-snug">
          三步，看你的 2027 雙曆
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-[1.85] text-[var(--text-secondary)]">
          寫名字、定生辰、對雙曆。名字用姓名學真算，只留在這台裝置；出生時間不確定也可以，差別會老實標明。先給白話結論，術語收在摺疊裡。
        </p>
        <MascotTrioChat />
        <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4 sm:px-5">
          <p className="font-serif-editorial text-[17px] font-medium">投票一下：2027 你是哪一派？</p>
          <p className="mt-1 text-[13px] text-[var(--text-muted)]">去廟裡安太歲，手機裡看水逆——台灣人過年前都在做這兩件事，你呢？</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="2027 你是哪一派">
            {["安太歲派", "水逆派", "兩個都怕", "都不信，但想看"].map((label) => (
              <button key={label} type="button" onClick={() => setFaction(faction === label ? null : label)} aria-pressed={faction === label}
                className={`min-h-[44px] touch-manipulation select-none rounded-full border px-4 text-[14.5px] transition-transform active:scale-95 ${faction === label ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]" : "border-[var(--border-subtle)] text-[var(--text-secondary)]"}`}>
                {label}
              </button>
            ))}
          </div>
          {faction ? <p className="mt-3 text-[14px] text-[var(--text-secondary)]">你是「{faction}」。查完把派別貼出去，看朋友站哪邊。</p> : null}
        </div>
        <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4 sm:px-5">
          <p className="font-serif-editorial text-[17px] font-medium">先投票：2027 你最想先看哪一件？</p>
          <p className="mt-1 text-[13px] text-[var(--text-muted)]">選一件，查完年曆直接帶你去看那張卡。朋友通常先看戀愛或金錢，你呢？</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="最想先看哪一件大事">
            {([["love", "戀愛感情"], ["money", "金錢財運"], ["career", "事業工作"], ["health", "健康作息"], ["family", "家庭人際"], ["study", "學習成長"]] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFocusTopic(focusTopic === key ? null : key)}
                aria-pressed={focusTopic === key}
                className={`min-h-[44px] touch-manipulation select-none rounded-full border px-4 text-[14.5px] transition-transform active:scale-95 ${
                  focusTopic === key
                    ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] font-medium text-[var(--bg-page)]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <ol aria-label="起盤三步" className="mt-6 flex items-center gap-2">
          {RITUAL_STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2" aria-current={i === ritualStep ? "step" : undefined}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border font-serif-editorial text-[15px] transition-[background-color,color,transform] duration-300 ${i === ritualStep ? "scale-110" : "scale-100"} ${i < ritualStep ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-[var(--bg-page)]" : i === ritualStep ? "border-[var(--accent-cinnabar)] text-[var(--accent-cinnabar)]" : "border-[var(--border-subtle)] text-[var(--text-muted)]"}`}>
                {i < ritualStep ? "✓" : ["壹", "貳", "參"][i]}
              </span>
              <span className={`text-[14px] ${i === ritualStep ? "font-medium" : "text-[var(--text-muted)]"}`}>{label}</span>
              {i < 2 ? <span aria-hidden="true" className={`h-px flex-1 ${i < ritualStep ? "bg-[var(--accent-brand)]" : "bg-[var(--border-subtle)]"}`} /> : null}
            </li>
          ))}
        </ol>

        <div className="relative mt-7 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-6 shadow-[inset_0_0_0_1px_var(--card-inner-sheen)] sm:px-8 sm:py-8">
          <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-gold-ornament)]" />

          <div aria-live="polite" className="relative mb-7 overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-5 text-center">
            <svg aria-hidden="true" viewBox="0 0 600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full opacity-70">
              <path d="M0,80 C120,45 240,95 360,65 C460,42 540,70 600,55 L600,120 L0,120 Z" fill="var(--accent-brand)" opacity="0.45" />
              <path d="M40,112 C180,82 320,104 560,78" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1.5" />
            </svg>
            <p className="relative text-[12px] tracking-[0.42em] text-[var(--accent-gold)]">GENSHU・安太歲，也看水逆</p>
            <p className="font-serif-editorial relative mt-2 min-h-[44px] text-[34px] font-medium leading-tight tracking-[0.14em]">
              {name.trim() || "你的名字"}
            </p>
            <p className="relative mt-1 text-[13px] opacity-70">
              {validDate ? `${date.replace(/-/g, " / ")}${time ? `・${time}` : "・時辰未定"}・${gender === "female" ? "女" : "男"}` : "寫下名字與生日，年曆就翻開了"}
            </p>
          </div>
          <div className="space-y-5">
            <label className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-[15px] text-[var(--text-muted)]">壹・你的名字</span>
              <input
                type="text"
                value={name}
                maxLength={24}
                autoComplete="name"
                placeholder="名字或暱稱，寫在年曆封面"
                onChange={(e) => setName(e.target.value)}
                aria-label="你的名字"
                className="mingli-field min-h-[48px] w-full rounded-lg px-3 text-base sm:w-56"
              />
            </label>
            <label className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-[15px] text-[var(--text-muted)]">貳・出生日期</span>
              <input
                type="date"
                value={date}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDate(e.target.value)}
                aria-label="出生日期"
                className="mingli-field min-h-[48px] w-full rounded-lg px-3 text-base sm:w-auto"
              />
            </label>
            <label className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-[15px] text-[var(--text-muted)]">出生時間（不確定也可以）</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                aria-label="出生時間，不確定可不填"
                className="mingli-field min-h-[48px] w-full rounded-lg px-3 text-base sm:w-auto"
              />
            </label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-[15px] text-[var(--text-muted)]">傳統排盤分男女</span>
              <div className="inline-flex rounded-full border border-[var(--border-subtle)] p-1" role="group" aria-label="傳統排盤分男女">
                {([["female", "女"], ["male", "男"]] as const).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGender(key)}
                    aria-pressed={gender === key}
                    className={`min-h-[40px] rounded-full px-5 text-[15px] ${
                      gender === key
                        ? "bg-[var(--accent-brand)] font-semibold text-[var(--bg-page)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={runQuery}
            disabled={!validName || !validDate || busy}
            className="mt-7 min-h-[56px] w-full touch-manipulation select-none rounded-full bg-[var(--text-main)] text-[17px] font-semibold tracking-[0.12em] text-[var(--bg-page)] transition-[opacity,transform] duration-200 active:scale-[0.985] disabled:opacity-40"
          >
            {busy ? "正在起盤…" : ritualStep === 0 ? "先寫下你的名字" : ritualStep === 1 ? "再定下你的生辰" : "參・翻開年曆，免費看"}
          </button>
          <p className="mt-4 text-center text-[13px] text-[var(--text-muted)]">
            不用註冊・資料不離開這台裝置・不同流派標明來源
          </p>
          {error ? (
            <p role="alert" className="mt-3 text-center text-[14px] text-[var(--accent-brand)]">{error}</p>
          ) : null}
        </div>

        {busy ? (
          <div role="status" aria-live="polite" className="mt-10 flex flex-col items-center py-6 text-center">
            <span aria-hidden="true" className="relative block h-20 w-20">
              <span className="absolute inset-0 rounded-full border border-[var(--accent-gold-ornament)] opacity-70 motion-safe:animate-[spin_9s_linear_infinite]" style={{ borderStyle: "dashed" }} />
              <span className="absolute inset-3 rounded-full border border-[var(--accent-brand)] opacity-50" />
              <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-cinnabar)] motion-safe:animate-[pulse_1.6s_ease-in-out_infinite]" />
            </span>
            <ul className="mt-7 space-y-2.5">
              {CASTING_LINES.map((line, i) => (
                <li
                  key={line}
                  className={`font-serif-editorial text-[16px] tracking-[0.14em] transition-[opacity,transform] duration-500 ${i <= casting ? "translate-y-0" : "translate-y-1"} ${
                    i <= casting ? "text-[var(--text-main)] opacity-100" : "text-[var(--text-muted)] opacity-35"
                  }`}
                >
                  {line}
                </li>
              ))}
            </ul>
            <span aria-hidden="true" className="mt-6 block h-[3px] w-44 overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <span
                className="block h-full origin-left rounded-full bg-[var(--accent-cinnabar)] transition-transform duration-500"
                style={{ transform: `scaleX(${Math.min(1, (casting + 1) / CASTING_LINES.length)})` }}
              />
            </span>
            <button
              type="button"
              onClick={() => pendingReveal.current?.()}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] px-6 text-[14px] text-[var(--text-muted)]"
            >
              跳過，直接看年曆
            </button>
          </div>
        ) : null}
      </section>

      {result ? (
        <div ref={resultRef} className="scroll-mt-24 space-y-16">
          {/* 年曆揭曉：水柱＋活盤金線＋流月宮位，結論一句先行 */}
          <section aria-label="2027 東西方流年對照" className="relative text-center">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">
              {result.name}的 2027・東西方對照
            </p>
            <h2 className="font-serif-editorial mt-4 text-[34px] font-semibold leading-snug sm:text-[42px]">
              {yearLabel}
            </h2>
            <dl className="mx-auto mt-5 max-w-xl space-y-2.5 text-left">
              <div className="flex items-baseline gap-3">
                <dt className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium tracking-[0.14em] text-[var(--accent-cinnabar)]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-cinnabar)]" />推進月
                </dt>
                <dd className="font-serif-editorial text-[17px] font-medium leading-snug">{favMonths("旺運") || "日常月居多"}</dd>
              </div>
              <div className="flex items-baseline gap-3">
                <dt className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium tracking-[0.14em] text-[var(--accent-gold)]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />慢行月
                </dt>
                <dd className="font-serif-editorial text-[17px] font-medium leading-snug">{favMonths("宜守") || "無明顯慢行月"}</dd>
              </div>
            </dl>
            <p className="mx-auto mt-3 max-w-xl text-left text-[13px] leading-[1.75] text-[var(--text-muted)]">
              八字流月定每格顏色，格內紫微流月主題，活盤節奏在逐月頁。幾套並列、標明來源，不合成一個分數；太歲只是其中一欄。
            </p>
            <div className="mx-auto max-w-xl">
              <PlainBlock title="白話先說・不用懂術語">
                <p>
                  <strong className="font-serif-editorial text-[17px] font-medium text-[var(--text-main)]">
                    {result.name}，今年主題是「{mainPalace?.theme}」。
                  </strong>
                  {mainPalace?.life}
                </p>
                <p>
                  <span className="font-medium text-[var(--accent-cinnabar)]">推進月</span>（{favMonths("旺運") || "今年日常月居多"}）把重要的事往前推；
                  <span className="font-medium text-[var(--accent-gold)]">慢行月</span>（{favMonths("宜守") || "無明顯慢行月"}）先整理、休息、把準備做足。
                </p>
                <p className="text-[14.5px] text-[var(--text-muted)]">
                  {result.taiSuiTypes.length ? `太歲方面你帶${result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、")}，只是提醒今年變動或摩擦多一點，不是整年倒楣。` : "今年你不沖太歲，節奏相對平穩，適合把長期計畫往前推一格。"}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    ["工作與錢", wangMonths ? `大事排在推進月談，慢行月只做準備與對帳。` : "今年靠穩定累積，不靠爆發，現金流留緩衝。"],
                    ["關係與家人", `今年「${mainPalace?.theme}」最有感，重要話在推進月說，慢行月少吵架多傾聽。`],
                    ["身體與節奏", shouMonths ? `慢行月是身體的休整期，睡眠與健康檢查排進去。` : "節奏平穩也要留白，別把行事曆塞滿。"],
                  ].map(([t, b]) => (
                    <div key={t} className="border-l-2 border-[var(--accent-brand)] pl-3">
                      <p className="font-serif-editorial text-[15px] font-medium text-[var(--text-main)]">{t}</p>
                      <p className="mt-1 text-[14px] leading-[1.85]">{b}</p>
                    </div>
                  ))}
                </div>
              </PlainBlock>
            </div>
            <div className="mx-auto max-w-xl">
              <MascotBubble id="xuanhu">
                嚶嗚，{result.name}今年主題是「{mainPalace?.theme}」。推進月（{favMonths("旺運") || "日常月居多"}）別拿來耍廢，慢行月（{favMonths("宜守") || "無明顯慢行月"}）別硬衝。太歲只是註記，別自己嚇自己。
              </MascotBubble>
              <MascotBubble id="yaoni">
                汪嗚！六件大事我都守好了{focusTopic ? "，你投票的那件我幫你標起來了" : ""}。先看最在意的那件，其他慢慢翻，我陪你。
              </MascotBubble>
              <MascotBubble id="shuhe">
                啾啾！月份我盯著：推進{favMonths("旺運") || "日常月居多"}、慢行{favMonths("宜守") || "無明顯慢行月"}。往下把年曆寫進你的行事曆，我準時提醒。
              </MascotBubble>
              <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4 text-left">
                <p className="font-serif-editorial text-[16px] font-medium">把你的 2027 貼出去，讓朋友接話</p>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="分享文案語氣">
                  {([["playful", "自嘲版"], ["serious", "認真版"], ["invite", "邀朋友版"]] as const).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setShareTone(key)}
                      aria-pressed={shareTone === key}
                      className={`min-h-[44px] touch-manipulation select-none rounded-full border px-4 text-[14.5px] transition-transform active:scale-95 ${
                        shareTone === key
                          ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]"
                          : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={copyShareText}
                    className="min-h-[50px] rounded-full bg-[var(--text-main)] px-5 text-[15px] font-medium text-[var(--bg-page)]"
                  >
                    {copied ? "文案已複製，貼去 Threads" : "複製 Threads 文案"}
                  </button>
                  <button
                    type="button"
                    onClick={downloadShareCard}
                    className="min-h-[50px] rounded-full border border-[var(--accent-brand)] px-5 text-[15px] font-medium text-[var(--accent-brand)]"
                  >
                    下載分享卡
                  </button>
                </div>
                {focusTopic ? (
                  <a
                    href={`#topic-${focusTopic}`}
                    className="mt-3 inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--accent-cinnabar)]"
                  >
                    先看你投票的那件大事 ↓
                  </a>
                ) : null}
              </div>
            </div>
            <CalendarGrid months={result.months} />
            <p className="mt-2 text-[12px] text-[var(--text-muted)]">
              朱砂推進月・青瓷日常月・金慢行月（八字流月）｜格內紫微流月主題
            </p>
            <div className="mx-auto mt-6 max-w-xl text-left">
              <p className="font-serif-editorial text-[18px] font-medium">今年的一個決定，放哪個月順勢？</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="選一個決定">
                {DECISIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDecision(d)}
                    aria-pressed={decision === d}
                    className={`min-h-[44px] touch-manipulation select-none rounded-full border px-5 text-[15px] transition-transform active:scale-95 ${
                      decision === d
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                {decisionMonths.length
                  ? `${decision}放在${decisionMonths.map((m) => m.solarApprox).join("、")}較順勢——八字流月節奏與活盤曲線同向的月份。慢行月先慢下來，把準備做足再推進。月份是節奏參考，不保證結果。`
                  : `${decision}今年沒有明顯推進月，日常月慢慢推也可以，慢行月先慢下來準備。月份是節奏參考，不保證結果。`}
                {DECISION_PLAIN[decision] ? ` ${DECISION_PLAIN[decision].push}${DECISION_PLAIN[decision].wait}` : ""}
              </p>
            </div>
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)] text-left">
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">八字・流年</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  {result.baziGanZhi}・日主{result.dayMaster}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">紫微・流年命宮</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  流年命宮・{result.ziweiPalace}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">姓名學</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  人格{result.nameRenGe}
                </p>
              </div>
            </div>
            {result.unknownTime ? (
              <p className="mx-auto mt-4 max-w-xl text-left text-[13px] leading-relaxed text-[var(--text-muted)]">
                出生時間未填，以正午估算；紫微命宮、人類圖與占星上升相關判讀僅供參考，補上時間會更準。
              </p>
            ) : null}
          </section>

          {/* 雙曆骨架：一本 2027，兩種曆 */}
          <section aria-label="一本 2027，兩種曆" className="mx-auto max-w-xl text-left">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">一本 2027，兩種曆</p>
            <h2 className="font-serif-editorial mt-2 text-[26px] leading-snug">東邊怎麼說，西邊怎麼說</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4">
                <p className="font-serif-editorial text-[16px]">東方曆・安太歲這一邊</p>
                <p className="mt-2 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                  {result.taiSuiTypes.length ? `你屬${result.zodiac}，今年${result.taiSuiTypes.map((x) => x.replace(/（.*）/g, "")).join("、")}——安太歲歸安太歲，日子自己過。` : `你屬${result.zodiac}，今年不沖太歲，東邊這欄相對平穩。`}
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                  天赦日今年有六天：2/28、4/29、5/15、7/14、9/26、12/11。老一輩說適合重新開始，一年六次准你重來——下載行事曆會一起寫進去。
                </p>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4">
                <p className="font-serif-editorial text-[16px]">西方曆・看水逆這一邊</p>
                <p className="mt-2 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                  {result.retroWindows.length ? result.retroWindows.map((w) => `${w.planet}逆行 ${w.start}–${w.end}`).join("、") + "。逆行不是倒楣，是回頭整理期：合約多看兩眼，舊帳先清一清。" : "今年逆行窗口已在占星章攤開，翻成回頭整理期看就好。"}
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                  {agreeMonths.length ? `兩邊都說順的月份：${agreeMonths.map((m) => m.solarApprox).join("、")}。` : "今年兩邊同向的月份不明顯，靠節奏慢慢推。"}
                  {cautionMonths.length ? `兩邊都說慢一點：${cautionMonths.map((m) => m.solarApprox).join("、")}。` : ""}
                  說法不一樣的月份不強行統一，你自己決定。
                </p>
              </div>
            </div>
          </section>

          {/* 親戚三題：過年回家小抄 */}
          <section aria-label="除夕圍爐，親戚就問那三題" className="mx-auto max-w-xl text-left">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">過年回家前先選一個</p>
            <h2 className="font-serif-editorial mt-2 text-[26px] leading-snug">除夕圍爐，親戚就問那三題</h2>
            <p className="mt-2 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">薪水多少？結婚了沒？年終領多少？先查好，今年這樣回——不用委屈自己配合，把話講清楚就好。</p>
            <div className="mt-5 space-y-3">
              {([["career", "「薪水多少？工作穩不穩？」"], ["love", "「結婚了沒？有沒有對象？」"], ["money", "「年終領多少？有沒有存錢？」"]] as const).map(([key, q]) => {
                const topic = result.topics.find((x) => x.key === key);
                if (!topic) return null;
                return (
                  <div key={key} className="border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-card)] px-4 py-3.5">
                    <p className="font-serif-editorial text-[16px] font-medium">{q}</p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">今年這樣回：{topic.conclusion}</p>
                    <a href={`#topic-${key}`} className="mt-1 inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)]">看{topic.title}那張卡 ↓</a>
                  </div>
                );
              })}
            </div>
          </section>

          <Year2027Topics topics={result.topics} focusTopic={focusTopic} />

          {/* 三系統 */}
          <section aria-label="證據：各系統並列" className="space-y-14">
            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="壹" eyebrow="八字・流年" title={`流年${result.baziGanZhi}，與你的日主相遇`} />
              <MascotBubble id="xuanhu" compact>
                嚶嗚，這章我講。八字看的是你出生那天的氣場，遇上丁未年會變成什麼節奏——先看白話，五行圖是證據。
              </MascotBubble>
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                今年氣場：{result.baziFavorability ? `今年對日主${result.dayMaster}是${result.baziFavorability}的年份` : `丁火未土，與日主${result.dayMaster}相遇`}
              </p>
              <PlainBlock title={PLAIN_TITLES.bazi}>
                <p>{ELEMENT_PLAIN[result.dayElement] ?? ""}</p>
                <p className="mt-2">
                  {result.baziFavorability.includes("喜用")
                    ? "今年的氣場站在你這邊，適合主動爭取：談升遷、接新案、把想法說出來，被看見的機率比平常高。"
                    : result.baziFavorability.includes("忌神")
                      ? "今年的氣場比較考驗你，不適合硬碰硬。守住現金流與健康，把大事拆小步，過了慢行段再加速。"
                      : "今年氣場中性，好壞多半看你自己的選擇。把節奏排好，推進月發力、慢行月休息，就是最好的用法。"}
                </p>
              </PlainBlock>
              <div className="mt-6">
                <ElementChart dayElement={result.dayElement} />
                <p className="mt-1 text-center text-[12px] text-[var(--text-muted)]">
                  實線相生・虛線相剋・金圈是你的日主{result.dayMaster}
                </p>
              </div>
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                日主{result.dayMaster}・{result.baziTenGods}
                {result.baziFavorability ? `・${result.baziFavorability}` : ""}
              </p>
              {result.baziSummary ? (
                <p className="mt-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">{result.baziSummary}</p>
              ) : null}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {result.baziOpportunities ? (
                  <div className="border-l-2 border-[var(--accent-brand)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-brand)]">適合推進</p>
                    <p className="mt-2 text-[15px] leading-[1.85]">{result.baziOpportunities}</p>
                  </div>
                ) : null}
                {result.baziRisks ? (
                  <div className="border-l-2 border-[var(--accent-gold-ornament)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-gold)]">慢行留意</p>
                    <p className="mt-2 text-[15px] leading-[1.85]">{result.baziRisks}</p>
                  </div>
                ) : null}
              </div>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="貳" eyebrow="紫微・十二宮" title={`今年的流年命宮：${result.ziweiPalace}`} />
              <MascotBubble id="yaoni" compact>
                汪嗚，十二間房我守門。今年你走進哪一間、四把鑰匙插在哪，我陪你一間一間看，不用背星名。
              </MascotBubble>
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                流年命宮行入{result.ziweiPalace}這個宮位，大限同時行{result.ziweiDecadal}；四化是四把鑰匙，流月逐月換門
              </p>
              <PlainBlock title={PLAIN_TITLES.ziwei}>
                <p>紫微把人生分成十二個房間，今年你走進的是「{mainPalace?.theme}」這一間。{mainPalace?.life}</p>
                <p className="mt-2">四化是四把鑰匙：化祿是資源與機會，化權是主導權，化科是名聲與貴人，化忌是要小心處理的功課。鑰匙插在哪間房，細節收在下方摺疊裡，不用背。</p>
              </PlainBlock>
              <div className="mt-6 grid grid-cols-4 gap-1.5" role="img" aria-label={`紫微十二宮格，流年命宮在${result.ziweiPalace}`}>
                {GRID_BRANCHES.map((branch, i) => {
                  if (!branch) {
                    return i === 5 ? (
                      <div key="center" className="col-span-2 row-span-2 grid place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 text-center">
                        <div>
                          <p className="font-serif-editorial text-[17px] font-medium leading-snug">{result.name}的<br />2027</p>
                          <p className="mt-1.5 text-[12px] tracking-[0.18em] text-[var(--accent-gold)]">丁未流年</p>
                        </div>
                      </div>
                    ) : null;
                  }
                  const palace = result.palaces.find((p) => p.branch === branch);
                  return (
                    <div
                      key={branch}
                      className={`min-h-[76px] rounded-lg border px-2 py-2 ${
                        palace?.isYearly
                          ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)]"
                          : palace?.isDecadal
                            ? "border-[var(--accent-gold-ornament)]"
                            : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <p className={`text-[12px] font-medium ${palace?.isYearly ? "text-[var(--accent-cinnabar)]" : "text-[var(--text-muted)]"}`}>
                        {branch}・{palace?.name ?? ""}
                      </p>
                      <p className="font-serif-editorial mt-1 text-[13px] leading-snug">
                        {palace?.stars.length ? palace.stars.join(" ") : "空宮"}
                      </p>
                      {palace?.isYearly ? <p className="mt-1 text-[12px] font-medium text-[var(--accent-cinnabar)]">流年命宮</p> : null}
                      {palace?.isDecadal && !palace?.isYearly ? <p className="mt-1 text-[12px] text-[var(--accent-gold)]">大限</p> : null}
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                大限行{result.ziweiDecadal}
                {result.ziweiMutagens.length ? `・流年四化：${result.ziweiMutagens.join("、")}` : ""}
              </p>
              <ul aria-label="紫微流月宮位" className="mt-5 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {result.months.map((m) => (
                  <li key={m.ziweiMonthLabel} className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-2">
                    <p className="text-[12px] text-[var(--text-muted)]">{m.ziweiMonthLabel}門</p>
                    <p className="font-serif-editorial mt-0.5 text-[14px] font-medium">{m.ziweiPalace}</p>
                  </li>
                ))}
              </ul>
              <details className="mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  術語與細節：四化鑰匙與流年星
                </summary>
              {result.ziweiMutagens.length ? (
                <ul aria-label="流年四化" className="mt-2 flex flex-wrap gap-2.5">
                  {result.ziweiMutagens.map((mutagen) => (
                    <li key={mutagen} className="rounded-full border border-[var(--accent-gold-ornament)] px-4 py-2 text-[14px] font-medium">
                      {mutagen}
                    </li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-4 space-y-0">
                {result.ziweiFlowStars.map((star) => (
                  <li key={star.name} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                    <span className="font-serif-editorial w-28 shrink-0 text-[15px] font-medium">
                      {star.name}入{star.palaceName}
                    </span>
                    <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{star.meaning}</span>
                  </li>
                ))}
              </ul>
              </details>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="參" eyebrow="星座占星・詳細章" title="你的三巨頭，與 2027 的天象" />
              <MascotBubble id="xuanhu" compact>
                嚶嗚，星軌歸我。太陽是你、月亮是你的心、上升是別人第一眼看到的你——先認自己，再看今年木星開哪扇門、土星在哪打地基。
              </MascotBubble>
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                太陽{result.astroBigThree[0]?.sign}、月亮{result.astroBigThree[1]?.sign}、上升{result.astroBigThree[2]?.sign}——先認識自己，再看今年的天象往哪裡推。
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {result.astroBigThree.map((b) => (
                  <div key={b.label} className="border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-4">
                    <p className="text-[12px] tracking-[0.24em] text-[var(--accent-gold)]">{b.label}</p>
                    <p className="font-serif-editorial mt-1 text-[20px] font-medium">{b.sign}</p>
                    <p className="mt-1.5 text-[14px] leading-[1.85] text-[var(--text-secondary)]">{b.plain}</p>
                  </div>
                ))}
              </div>
              {result.unknownTime ? (
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-muted)]">出生時間未填，上升與宮位以正午估算、僅供參考；太陽月亮星座不受影響。</p>
              ) : null}
              <PlainBlock title={PLAIN_TITLES.astro}>
                <p>水星管你怎麼想怎麼說，金星管愛與錢的品味，火星管行動與脾氣——六件大事裡的戀愛、金錢、事業，占星這一章就是這樣對應的。</p>
              </PlainBlock>
              <ul aria-label="個人行星落點" className="mt-5 space-y-0">
                {result.astroPlanets.map((p) => (
                  <li key={p.name} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                    <span className="font-serif-editorial w-24 shrink-0 text-[15px] font-medium">
                      {p.name}
                      <span className="block text-[12.5px] font-normal text-[var(--text-muted)]">{p.role}</span>
                    </span>
                    <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                      {p.sign}・第{p.house}宮（{HOUSE_PLAIN[p.house]}）。{p.plain}
                    </span>
                  </li>
                ))}
              </ul>
              <PlainBlock title="2027 行運・木星開門、土星打地基">
                <p>
                  木星管擴張與機會，今年行經{signOf(result.jupiterLon)}座、走進你的第{result.jupiterHouse}宮（{HOUSE_PLAIN[result.jupiterHouse]}）——這一帶的門比較容易開，適合主動爭取。
                  土星管責任與考驗，今年在{signOf(result.saturnLon)}座、你的第{result.saturnHouse}宮（{HOUSE_PLAIN[result.saturnHouse]}）——這一帶要認真打地基，慢工出細活，之後會感謝今年的自己。
                </p>
                <p className="mt-2">{result.astroLines.join("；")}。</p>
              </PlainBlock>
              <div className="mt-7">
                <OrbitChart jupiterLon={result.jupiterLon} saturnLon={result.saturnLon} />
                <p className="mt-2 text-center text-[12px] text-[var(--text-muted)]">2027 年中黃道位置・實算行運</p>
              </div>
              <h4 className="font-serif-editorial mt-7 text-[18px] font-medium">十二宮地圖・今年的舞台在哪</h4>
              <ol aria-label="十二宮地圖" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {result.astroHouses.map((h) => (
                  <li
                    key={h.house}
                    className={`border px-2.5 py-2.5 ${
                      h.house === result.jupiterHouse
                        ? "border-[var(--accent-gold-ornament)]"
                        : h.house === result.saturnHouse
                          ? "border-[var(--accent-brand)]"
                          : "border-[var(--border-subtle)]"
                    }`}
                  >
                    <p className="text-[12px] font-medium text-[var(--text-muted)]">第{h.house}宮・{h.theme}</p>
                    <p className="font-serif-editorial mt-1 text-[13.5px] leading-snug">
                      {h.planets.length ? h.planets.join(" ") : "—"}
                    </p>
                    {h.house === result.jupiterHouse ? <p className="mt-1 text-[12px] font-medium text-[var(--accent-gold)]">木星行運</p> : null}
                    {h.house === result.saturnHouse ? <p className="mt-1 text-[12px] font-medium text-[var(--accent-brand)]">土星行運</p> : null}
                  </li>
                ))}
              </ol>
              <h4 className="font-serif-editorial mt-7 text-[18px] font-medium">逆行雷達・回頭整理期</h4>
              <p className="mt-2 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                逆行不是倒楣，是行星在天上看起來往回走的一段時間。適合回頭檢查合約、舊關係、舊計畫，不適合硬衝新約——把這些日期寫進年曆，提醒自己慢一點。
              </p>
              {result.retroWindows.length ? (
                <ul aria-label="2027 逆行窗口" className="mt-3 space-y-0">
                  {result.retroWindows.map((w) => (
                    <li key={`${w.planet}-${w.start}`} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                      <span className="font-serif-editorial w-28 shrink-0 text-[15px] font-medium">
                        {w.planet}逆行
                        <span className="block text-[12.5px] font-normal text-[var(--accent-cinnabar)]">{w.start} – {w.end}</span>
                      </span>
                      <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{w.plain}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[15px] text-[var(--text-secondary)]">2027 年水金火沒有明顯逆行窗口，照常推進即可。</p>
              )}
              <PlainBlock title="生活情境">
                <p>戀愛看金星與第七宮：{result.astroPlanets.find((p) => p.name.includes("金星"))?.sign ?? ""}的品味，決定你被什麼樣的人吸引。金錢看金星與第二、八宮，事業看第十宮與木土星今年走進的宮位——六件大事的占星依據，都在這一章。</p>
              </PlainBlock>
              {result.astroAspects.length ? (
                <details className="mt-4">
                  <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                    術語與細節：行運相位
                  </summary>
                  <ul className="mt-2 space-y-0">
                    {result.astroAspects.map((line) => (
                      <li key={line} className="border-t border-[var(--border-subtle)] py-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                        {line}
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <p className="mt-6 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                  年中木星、土星與本命行星沒有緊密相位，今年的推力多半來自日常選擇，慢慢走也算數。
                </p>
              )}
            </article>
            <article className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="肆" eyebrow="人類圖・詳細章" title={`${result.hdType}，今年怎麼用力才順`} />
              <MascotBubble id="shuhe" compact>
                啾啾，這章看你做決定的節奏。九個中心哪裡穩定、哪裡容易被牽著跑，我逐月幫你盯接通的日子。
              </MascotBubble>
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                {result.hdProfile} {result.hdProfileName}・{result.hdAuthority}・{result.hdDefinition}
              </p>
              <PlainBlock title={PLAIN_TITLES.hd}>
                <p>你是{result.hdType}。{HD_PLAIN[result.hdType] ?? ""}</p>
                <p className="mt-2">{result.hdTypeGuide}</p>
                <p className="mt-2">策略：{result.hdStrategy}。今年接案、談合作、做決定前，先照這個節奏走，阻力會小很多。</p>
              </PlainBlock>
              <PlainBlock title="做大決定的步驟・內在權威">
                <p>{result.hdAuthorityExplain}</p>
                <p className="mt-2">人生角色 {result.hdProfile}（{result.hdProfileName}）：{result.hdProfileExplain}</p>
              </PlainBlock>
              <h4 className="font-serif-editorial mt-7 text-[18px] font-medium">九中心・哪裡是你的穩定力量</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
                青瓷填滿的是定義中心——你天生穩定、可以依靠的力量；空心的是開放中心——容易受環境影響，也是今年學習與放鬆的地方。
              </p>
              <ul aria-label="人類圖九中心" className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {result.hdCenters.map((c) => (
                  <li key={c.key} className="flex gap-3 border border-[var(--border-subtle)] px-3.5 py-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 rounded-[4px] border border-[var(--accent-brand)]"
                      style={{ background: c.defined ? "var(--accent-brand)" : "transparent" }}
                    />
                    <span>
                      <span className="font-serif-editorial text-[15px] font-medium">
                        {c.name}
                        <span className="ml-2 text-[12.5px] font-normal text-[var(--text-muted)]">{c.defined ? "定義・穩定力量" : "開放・學習處"}</span>
                      </span>
                      <span className="mt-1 block text-[14px] leading-[1.85] text-[var(--text-secondary)]">{c.plain}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <h4 className="font-serif-editorial mt-7 text-[18px] font-medium">你的通道・天賦怎麼運作</h4>
              {result.hdChannels.length ? (
                <ul aria-label="人類圖通道" className="mt-3 space-y-0">
                  {result.hdChannels.map((c) => (
                    <li key={c.id} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                      <span className="font-serif-editorial w-24 shrink-0 text-[15px] font-medium">{c.id}</span>
                      <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                        <span className="font-medium text-[var(--text-main)]">{c.name}</span>——{c.theme}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">你沒有固定通道，彈性就是你的天賦：在對的環境裡，你能映照出整個團隊的狀態。</p>
              )}
              <PlainBlock title="自我檢測・順流與逆流的感覺">
                <p>順著自己節奏走的時候，你會感覺到「{result.hdSignature}」；硬撐逆著來的時候，會先冒出「{result.hdNotSelf}」。今年把這兩個感覺當儀表板：{result.hdNotSelf}連續出現一週，就回頭檢查是不是接了不適合自己的事。</p>
              </PlainBlock>
              <h4 className="font-serif-editorial mt-7 text-[18px] font-medium">2027 逐月行運・哪個月被接通</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">每月月中取樣：行運暫時接通你的通道時，那個月做事比較順、靈感比較多；沒接通的月份，照自己的策略慢慢來。</p>
              <ol aria-label="人類圖逐月行運" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {result.hdMonthly.map((m) => (
                  <li key={m.month} className={`border px-2.5 py-2.5 ${m.channels.length ? "border-[var(--accent-brand)]" : "border-[var(--border-subtle)]"}`}>
                    <p className="font-serif-editorial text-[15px] font-medium">{m.month}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">
                      {m.channels.length ? m.channels.join("、") : "照策略慢行"}
                    </p>
                  </li>
                ))}
              </ol>
              <PlainBlock title="生活情境">
                <p>工作：{result.hdType === "投射者" ? "等被邀請或被看見再出手，報價與定位先講清楚。" : result.hdType === "顯示者" ? "自己開局前先知會關鍵夥伴，減少無謂阻力。" : result.hdType === "反映者" ? "重大決定等一個月亮週期，環境對了答案自然浮現。" : "身體有回應再投入，做喜歡的事續航力最強。"}關係：被看見與被邀請的品質，比數量重要。身體：{result.hdAuthority.includes("情緒") ? "情緒波平了再拍板，睡眠是你的決策工具。" : result.hdAuthority.includes("薦骨") ? "聽身體第一秒的嗯哼或抗拒，別用腦袋硬說服自己。" : "留白與休息不是偷懶，是你的校準方式。"}</p>
              </PlainBlock>
              {result.unknownTime ? (
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-muted)]">出生時間未填，類型與權威以正午估算、可能偏差；補上時間會更準。</p>
              ) : null}
              <details className="mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  術語與細節：行運閘門
                </summary>
                <ul className="mt-2 space-y-0">
                  {result.hdTransitLines.map((line) => (
                    <li key={line} className="border-t border-[var(--border-subtle)] py-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                      {line}
                    </li>
                  ))}
                </ul>
              </details>
            </article>

            <article className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="伍" eyebrow="姓名學" title={`「${result.name}」寫在年曆封面`} />
              <MascotBubble id="yaoni" compact>
                汪嗚，你的名字我蓋好印了。五格三才看的是這張名片的氣質，不是判決——知道怎麼用它就好。
              </MascotBubble>
              <p className="mt-4 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                名字不是裝飾：康熙筆畫五格三才真算，人格{result.nameRenGe}、總格{result.nameZongGe}，三才{result.nameSanCai}。
              </p>
              <PlainBlock title={PLAIN_TITLES.name}>
                <p>人格看你給人的第一印象與做事風格，總格看後半生的整體走向，三才看名字裡天、人、地三股力量合不合。名字不是命運的判決，是一張你每天帶著走的名片——知道它的氣質，就知道怎麼用它。</p>
              </PlainBlock>
              <ul aria-label="姓名筆畫五行" className="mt-5 flex flex-wrap gap-2.5">
                {result.nameChars.map((c, i) => (
                  <li key={`${c.char}-${i}`} className="rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-center">
                    <span className="font-serif-editorial text-[20px] font-medium">{c.char}</span>
                    <span className="mt-0.5 block text-[12px] text-[var(--text-muted)]">{c.strokes} 畫・屬{c.element}</span>
                  </li>
                ))}
              </ul>
              <details className="mt-4">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  判斷口徑
                </summary>
                <p className="pb-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  康熙字典筆畫起五格（天格、人格、地格、外格、總格），三才看天人地五行生剋，並對照八字喜用。暱稱也能算，算的是你寫下的這串字。
                </p>
              </details>
            </article>

            <article className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="歲" eyebrow="太歲・其中一項" title={taiSuiPlain.title} />
              <MascotBubble id="shuhe" compact>
                啾啾，太歲這一欄我報。值沖刑害破只是提醒變動多一點，安太歲的精神是敬天修心，不是花錢消災。
              </MascotBubble>
              <p className="mt-4 text-[14px] tracking-wide text-[var(--text-muted)]">
                {result.name}屬{result.zodiac}（{result.birthYearGanZhi}）
                {result.taiSuiTypes.length > 1 ? `・同時帶${result.taiSuiTypes.slice(1).map((t) => t.replace(/（.*）/g, "")).join("、")}` : ""}
              </p>
              <div className="mx-auto mt-2 max-w-[300px]">
                <Year2027TaiSuiRing userZhi={result.userZhi} relation={result.taiSuiRelation} />
              </div>
              <p className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{taiSuiPlain.body}</p>
              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
                <div className="bg-[var(--bg-page)] px-4 py-3.5">
                  <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">2027 值年太歲</p>
                  <p className="font-serif-editorial mt-1 text-[16px] font-medium">丁未・{result.zhiNianGeneral}</p>
                </div>
                <div className="bg-[var(--bg-page)] px-4 py-3.5">
                  <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">你的本命太歲</p>
                  <p className="font-serif-editorial mt-1 text-[16px] font-medium">{result.birthYearGanZhi}・{result.benMingGeneral}</p>
                </div>
              </div>
              <details className="mt-4">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  判斷口徑
                </summary>
                <p className="pb-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  道教六十甲子太歲，出生年支（立春換年）與流年未支比對值、沖、刑、害、破五類。安太歲的傳統精神是敬天修心、主動調整，不是花錢消災；這一頁不賣化解商品。
                </p>
              </details>
            </article>

          </section>

          <section aria-label="三套系統一起看" className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">一起看・不強行統一</p>
            <h3 className="font-serif-editorial mt-2 text-[24px] font-medium leading-snug">幾套系統，說的是同一件事嗎？</h3>
            <MascotBubble id="xuanhu" compact>
              嚶嗚，圓桌時間。幾套系統角度不同，說法不同很正常；同向點頭的月份，才是真的值得排大事的日子。
            </MascotBubble>
            <div className="mt-4 space-y-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
              <p>
                {agreeMonths.length
                  ? `八字與活盤同向看好的月份是${agreeMonths.map((m) => m.solarApprox).join("、")}——兩套系統點頭的月份，適合把最重要的事排進去。`
                  : "今年八字與活盤沒有同時大聲說好的月份，代表節奏偏穩，適合小步推進、不必等完美時機。"}
              </p>
              <p>
                {cautionMonths.length
                  ? `兩套都提醒慢行的月份是${cautionMonths.map((m) => m.solarApprox).join("、")}——這幾個月先慢下來，簽約與大額支出多看一眼。`
                  : "沒有兩套系統同時警告的月份，日常留意即可，不用自己嚇自己。"}
              </p>
              <p>紫微說今年的主題是「{mainPalace?.theme}」，八字說今年的氣場是{result.baziFavorability || "中性"}，太歲只是其中一欄提醒。三套說法不同，是因為看的角度不同——就像年曆、月曆與日記，本來就該一起看。</p>
            </div>
          </section>

          {/* 逐月年曆頁 */}
          {result.months.length ? (
            <section ref={riverRef} aria-label="十二流月節奏">
              <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">逐月年曆</p>
              <h3 className="font-serif-editorial mt-2 text-[26px] font-medium leading-snug">十二個月，一頁一頁翻</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                一頁一月，依節氣流月干支排列，立春換年。朱砂推進月、青瓷日常月、金慢行月；三靈獸輪值陪你翻，每頁標紫微流月主題、活盤節奏與人類圖接通通道。
              </p>
              <MonthCalendar months={result.months} />
              <details className="mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  術語與細節：逐月引擎判讀原文
                </summary>
                <ul className="mt-2 space-y-0">
                  {result.months.map((m) => (
                    <li key={m.ganZhi} className="border-t border-[var(--border-subtle)] py-3 text-[14px] leading-[1.85] text-[var(--text-secondary)]">
                      <span className="font-medium text-[var(--text-main)]">{m.solarApprox}・{m.ganZhi}・{m.favorability}</span>
                      <span className="block">{m.tip}</span>
                      <span className="block text-[13px] text-[var(--text-muted)]">紫微{m.ziweiMonthLabel}門・{m.ziweiPalace}：{m.ziweiVerdict}｜活盤{m.livingLabel}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          ) : null}

          <section aria-label="分享與延伸" className="space-y-5">
            <button
              type="button"
              onClick={downloadIcs}
              className="min-h-[54px] w-full rounded-full bg-[var(--accent-brand)] text-[16px] font-medium tracking-[0.1em] text-[var(--bg-page)]"
            >
              把推進／慢行月寫進我的行事曆（ICS）
            </button>
            <button
              type="button"
              onClick={copyInviteText}
              className="min-h-[54px] w-full rounded-full border border-[var(--accent-brand)] text-[16px] font-medium tracking-[0.1em] text-[var(--accent-brand)]"
            >
              {inviteCopied ? "邀請文案已複製，貼給朋友" : "拉朋友一起查，對月份"}
            </button>
            <nav aria-label="延伸閱讀" className="flex flex-wrap gap-x-6 gap-y-1">
              <Link href="/overview" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                免費排完整命盤
              </Link>
              <Link href="/living-chart" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                把今年走成活盤
              </Link>
              <Link href="/home-direction" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                看看家裡的方位
              </Link>
            </nav>
            <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
              八字、紫微、占星、人類圖、姓名學、活盤、太歲各自怎麼說，都攤開在上面，不強行統一成一個答案。單次深度報告規劃中，免費查詢先看再說。
            </p>
          </section>
          {/* 手機底部分享列：拇指可達，安全區留白 */}
          <div
            className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 pt-2.5 sm:hidden"
            style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={copyShareText}
                className="min-h-[50px] touch-manipulation select-none rounded-full bg-[var(--text-main)] text-[15px] font-medium text-[var(--bg-page)] transition-transform active:scale-[0.98]"
              >
                {copied ? "已複製，去貼上" : "複製分享文案"}
              </button>
              <button
                type="button"
                onClick={downloadShareCard}
                className="min-h-[50px] touch-manipulation select-none rounded-full border border-[var(--accent-brand)] text-[15px] font-medium text-[var(--accent-brand)] transition-transform active:scale-[0.98]"
              >
                下載分享卡
              </button>
            </div>
          </div>
          <div aria-hidden="true" className="h-20 sm:hidden" />
        </div>
      ) : null}
    </div>
  );
}
