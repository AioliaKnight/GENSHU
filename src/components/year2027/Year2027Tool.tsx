"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { TaiSuiRelation } from "./Year2027Stage";
import { buildTopics, Year2027Topics, type TopicCard } from "./Year2027Topics";
import { MascotBubble, MascotTrioChat, YEAR_MASCOTS, type YearMascotId } from "./Year2027Mascots";
import { Reveal } from "./Year2027Motion";
import { INVITE_COPY, MONTH_RHYTHM, MONTH_THEME_JOIN, pickCopy, shareCopy } from "./Year2027Copy";
import { Year2027Game, type GameQuery } from "./Year2027Game";
import { copyTextSafe } from "@/lib/clipboard";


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
  const [shareTone, setShareTone] = useState<"playful" | "serious" | "invite">("playful");
  const [inviteCopied, setInviteCopied] = useState(false);
  const [journey, setJourney] = useState(0);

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

  async function runQuery(q: GameQuery) {
    if (busy) return;
    const name = q.name;
    const date = q.date;
    const time = q.time;
    const gender = q.gender;
    setName(q.name); setDate(q.date); setTime(q.time); setGender(q.gender);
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
        setJourney(0);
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
    const escapeIcs = (str: string) =>
      str
        .replace(/\\/g, "\\\\")
        .replace(/\r?\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    const dtStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const nextDayStr = (year: number, month: number, day: number) => {
      const d = new Date(Date.UTC(year, month - 1, day + 1));
      return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
    };
    const events: string[] = [];
    const pushEvent = (year: number, month: number, day: number, title: string, desc: string) => {
      events.push(
        [
          "BEGIN:VEVENT",
          `UID:genshu-${year}-${month}-${day}-${events.length}@genshu.app`,
          `DTSTAMP:${dtStamp}`,
          `DTSTART;VALUE=DATE:${year}${pad(month)}${pad(day)}`,
          `DTEND;VALUE=DATE:${nextDayStr(year, month, day)}`,
          `SUMMARY:${escapeIcs(title)}`,
          `DESCRIPTION:${escapeIcs(desc)}`,
          "END:VEVENT",
        ].join("\r\n")
      );
    };
    pushEvent(2027, 2, 4, "立春・丁未年交棒", "2027 流年正式交棒，生肖以立春換年。安太歲也看水逆 https://www.genshu.app/2027");
    // 天赦日 2027 六天：老一輩說適合重新開始（傳統曆書口徑，不賣不代辦）
    ([[2,28],[4,29],[5,15],[7,14],[9,26],[12,11]] as const).forEach(([m,d]) =>
      pushEvent(2027, m, d, "天赦日・適合重新開始", "一年六次准你重來的日子：重開一件事、先跟自己和解。GENSHU 不賣化解商品。"));
    const SOLAR_TERM_STARTS_2027: readonly (readonly [number, number, number])[] = [
      [2027, 2, 4], [2027, 3, 6], [2027, 4, 5], [2027, 5, 6], [2027, 6, 6], [2027, 7, 7],
      [2027, 8, 7], [2027, 9, 8], [2027, 10, 8], [2027, 11, 7], [2027, 12, 7], [2028, 1, 6],
    ];
    result.months.forEach((m, i) => {
      const [yr, mo, dy] = SOLAR_TERM_STARTS_2027[i] ?? [2027, Math.min(12, i + 1), 1];
      if (m.favorability === "旺運") pushEvent(yr, mo, dy, `推進月・${m.solarApprox}`, `${monthPlain(m, i)} 節奏參考，不保證結果。`);
      if (m.favorability === "宜守") pushEvent(yr, mo, dy, `慢行月・${m.solarApprox}`, `${monthPlain(m, i)} 節奏參考，不保證結果。`);
    });
    result.retroWindows.forEach((w) => {
      const [mm, dd] = w.start.split("/").map(Number);
      if (mm && dd) pushEvent(2027, mm, dd, `${w.planet}逆行・回頭整理期（至 ${w.end}）`, w.plain);
    });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GENSHU//2027 Year Calendar//ZH-TW", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR"].join("\r\n");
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
    ctx.fillStyle = "rgb(130,96,45)";
    ctx.fillText(yearLabel, 96, 660);
    ctx.font = "42px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(33,30,27)";
    ctx.fillText(`紫微流年命宮行入${result.ziweiPalace}・${result.astroLines[0] ?? ""}`, 96, 760);
    ctx.fillStyle = "rgb(44,107,99)";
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
    const ok = await copyTextSafe(text);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2400);
  }

  async function copyInviteText() {
    const text = pickCopy(INVITE_COPY, new Date().getDate());
    const ok = await copyTextSafe(text);
    setInviteCopied(ok);
    if (ok) window.setTimeout(() => setInviteCopied(false), 2400);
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
  const JOURNEY = [
    { label: "今年", scene: "先看大方向：主題是什麼、哪幾個月順" },
    { label: "六件大事", scene: "戀愛、金錢、事業，今年各自走到哪" },
    { label: "逐月", scene: "十二個月，一頁一頁排進日子" },
    { label: "依據", scene: "想驗證再看：各系統 2027 怎麼說" },
    { label: "帶走", scene: "分享給朋友，把月份寫進行事曆" },
  ];
  const stage = result ? journey : 0;
  const STAGES = result ? JOURNEY.map((j) => j.label) : ["起盤"];
  const goJourney = (n: number) => {
    setJourney(Math.min(JOURNEY.length - 1, Math.max(0, n)));
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const agreeMonths = result?.months.filter((m) => m.favorability === "旺運" && m.livingLabel === "推進") ?? [];
  const cautionMonths = result?.months.filter((m) => m.favorability === "宜守" && m.livingLabel === "慢行") ?? [];
  const mainPalace = result ? palacePlain(result.ziweiPalace) : null;
  const taiSuiPlain =
    result && result.taiSuiTypes.length
      ? TAI_SUI_PLAIN[result.taiSuiTypes[0].includes("自刑") ? "值太歲" : result.taiSuiTypes[0].slice(0, 3)] ?? TAI_SUI_PLAIN["平順"]
      : TAI_SUI_PLAIN["平順"];

  return (
    <Year2027Game
      result={result}
      casting={casting}
      error={error}
      onQuery={runQuery}
      onReset={() => { setResult(null); setJourney(0); }}
      onDownloadIcs={downloadIcs}
      onDownloadCard={downloadShareCard}
    />
  );
}
