"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { TaiSuiRelation } from "./Year2027Stage";
import { buildTopics, Year2027Topics, type TopicCard } from "./Year2027Topics";

const Year2027TaiSuiRing = dynamic(
  () => import("./Year2027Stage").then((mod) => mod.Year2027TaiSuiRing),
  { ssr: false }
);

/**
 * 2027 丁未流年免費查詢《2027 潮汐表》（墨金劇場・綜合運用）：
 * 主軸是潮汐——十二個月水勢查表，哪月出海、哪月靠港。
 * 借紫微的門（主門／四化鑰匙／流月門）與八字的風向（五行生剋），
 * 姓名學是船名（五格三才真算），人類圖行運、紫微流月、活盤曲線
 * 逐月並列標來源不合成假分數；沖太歲只是其中一項資訊卡。
 * 四關輕提示（入場→起盤→潮汐→證據）不搶主角，不焦慮逼單。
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
const CASTING_LINES = ["八字・量十二流月的水勢", "紫微・看每月哪扇門開", "人類圖・行運接通哪些開關", "姓名學・把你的名字刻上船名"];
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
    body: "今年帶害，耗損多在人際的暗流。少捲入是非、重要訊息留文字紀錄，精力留給真正重要的人。",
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
  命宮: { theme: "自己", life: "今年的題目回到你自己身上：想清楚要成為什麼樣的人，比急著證明給誰看更重要。適合調整形象、習慣與人生方向。" },
  兄弟宮: { theme: "手足與同儕", life: "今年容易在朋友、同事、合夥人之間有事發生。誰值得深交、誰只適合點頭之交，今年會看得很清楚。" },
  夫妻宮: { theme: "伴侶與一對一關係", life: "今年的重點在親密關係與重要合作：談清楚期待、把話說在前面，關係反而能往前走一步。" },
  子女宮: { theme: "孩子、作品與玩樂", life: "今年適合把心力放在孩子、創作或一件讓你開心的事上。產出與玩樂不是浪費，是今年的充電方式。" },
  財帛宮: { theme: "收入與花錢方式", life: "今年錢的進出會比較有感。重點不在賺快錢，在把收入來源與花錢習慣排整齊，帳目清楚心就安。" },
  疾厄宮: { theme: "身體與作息", life: "今年身體會用小訊號提醒你：睡眠、飲食、舊毛病都值得排進日曆照顧。先把作息顧好，其他事才推得動。" },
  遷移宮: { theme: "外出、搬遷與新環境", life: "今年適合走出去：旅行、搬家、換城市、接觸新圈子。離開熟悉的地方，反而看見新的機會。" },
  僕役宮: { theme: "團隊與人脈", life: "今年靠人成事：團隊、下屬、社群裡的人會是關鍵。先對人好、把分工講清楚，助力自己會來。" },
  官祿宮: { theme: "工作與事業", life: "今年工作是主舞台：職位、專案、名聲都容易有進展。把代表作做出來，比到處應酬更有效。" },
  田宅宮: { theme: "家與不動產", life: "今年的安頓感來自家：整理住處、處理房子或家人事務。家裡穩了，外面的事就穩一半。" },
  福德宮: { theme: "心情與享受", life: "今年適合把日子過舒服一點：興趣、休息、精神生活都是正事。心情穩，判斷就穩。" },
  父母宮: { theme: "長輩、文書與靠山", life: "今年與長輩、主管、文件合約有關的事會浮上來。禮數做足、文件看仔細，貴人常藏在長輩那一輩。" },
};
const DECISION_PLAIN: Record<string, { push: string; wait: string }> = {
  換工作: { push: "大潮月適合投履歷、談條件、正式到職，面試官比較容易看見你的好。", wait: "緩潮月先把作品與人脈備好，不要在情緒最低點裸辭。" },
  搬家: { push: "大潮月適合簽約、入住、整理新家，搬遷的混亂比較快落定。", wait: "緩潮月先看房比價、清掉舊物，合約條款逐條看。" },
  告白: { push: "大潮月適合把話說出口、約第一次正式見面，對方比較接得住你的真心。", wait: "緩潮月先當朋友相處，別在對方忙亂時逼答案。" },
  創業: { push: "大潮月適合上線、開賣、談合作，第一批客人比較容易進門。", wait: "緩潮月先做產品與現金流試算，別急著簽長約、租大辦公室。" },
  簽約: { push: "大潮月適合拍板簽字，條件比較談得下來。", wait: "緩潮月把條款帶回家看一晚，重要合約不當場簽。" },
};
const HD_PLAIN: Record<string, string> = {
  生產者: "你適合回應生活丟來的機會，身體有勁再投入，做喜歡的事最有續航力。",
  顯示生產者: "你速度快、能多線進行，先試了再調整方向，適合邊做邊修正。",
  投射者: "你適合看全局、給方向，等被邀請或被看見時出手，影響力最大。",
  顯示者: "你適合自己發起、自己開局，先知會身邊的人，阻力會小很多。",
  反映者: "你適合等一個月亮週期再做大決定，環境對了，答案自己會浮出來。",
};
const ELEMENT_PLAIN: Record<string, string> = {
  木: "你的日主屬木，像樹。2027 丁火未土，火會洩木、土會耗木：今年適合把力氣花在少數重要的事，別四處開枝散葉。",
  火: "你的日主屬火，與丁未年同氣。今年火勢旺、表現欲強，適合被看見；留意燥熱與衝動，先睡飽再拍板。",
  土: "你的日主屬土，未土是你的同伴、丁火來生你。今年根基感強，適合置產、定居、把長期計畫落實。",
  金: "你的日主屬金，土來生金、火來鍛金。今年像被打磨：壓力裡出形狀，專業與名聲容易被鍛出來。",
  水: "你的日主屬水，火土之年水勢受制。今年適合低調蓄力、學習與布局，大動作等大潮月再出手。",
};
function palacePlain(name: string) {
  return PALACE_PLAIN[name] ?? PALACE_PLAIN[`${name}宮`] ?? { theme: name, life: "今年這個領域會比較有感，留意生活裡對應的人與事，順勢調整就好。" };
}
function monthPlain(m: MonthItem): string {
  const base = m.favorability === "旺運"
    ? "大潮月：適合推進大事，談判、告白、上線都順水。"
    : m.favorability === "宜守"
      ? "緩潮月：先靠港整理，重要決定緩一緩。"
      : "平潮月：照日常節奏走，小步推進即可。";
  return `${base}這個月紫微門開在${palacePlain(m.ziweiPalace).theme}。`;
}
function PlainBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-4 text-left">
      <p className="text-[12px] font-medium tracking-[0.24em] text-[var(--accent-brand)]">{title}</p>
      <div className="mt-2 text-[15px] leading-[1.95] text-[var(--text-secondary)]">{children}</div>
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
    <div className="relative">
      <span
        aria-hidden="true"
        className="font-serif-editorial pointer-events-none absolute -top-7 right-0 select-none text-[92px] font-semibold leading-none text-[var(--accent-brand)] opacity-[0.09]"
      >
        {mark}
      </span>
      <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">{eyebrow}</p>
      <h3 className="font-serif-editorial mt-2 text-[24px] font-medium leading-snug">{title}</h3>
      <span aria-hidden="true" className="mt-4 block h-px w-16 bg-[var(--accent-gold-ornament)]" />
    </div>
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


/** 潮汐表揭曉：十二月水柱依八字流月水勢升降，活盤曲線金線並列，紫微流月門標在柱頂 */
function TideTable({ months }: { months: MonthItem[] }) {
  const W = 390;
  const H = 210;
  const base = 168;
  const colW = W / 12;
  const heightOf = (f: string) => (f === "旺運" ? 118 : f === "宜守" ? 52 : 86);
  const livingY = (pct: number) => base - Math.max(18, Math.min(150, (pct - 20) * 2.2));
  const curve = months
    .map((m, i) => `${i === 0 ? "M" : "L"}${(colW * i + colW / 2).toFixed(1)},${livingY(m.livingPct).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="2027 潮汐表：十二月水柱，朱砂大潮、青瓷平潮、金緩潮，金線為活盤曲線" className="mx-auto mt-6 w-full max-w-[440px]">
      {[0.33, 0.66, 1].map((t) => (
        <line key={t} x1="0" x2={W} y1={base - 118 * t} y2={base - 118 * t} stroke="var(--border-subtle)" strokeDasharray="2 6" />
      ))}
      {months.map((m, i) => {
        const x = colW * i + 5;
        const h = heightOf(m.favorability);
        return (
          <g key={`${m.solarApprox}-${i}`}>
            <rect x={x} y={base - h} width={colW - 10} height={h} rx="5" fill={favorColor(m.favorability)} opacity={m.favorability === "旺運" ? 0.92 : 0.62} />
            <path d={`M ${x} ${base - h} q ${(colW - 10) / 4} -5 ${(colW - 10) / 2} 0 q ${(colW - 10) / 4} 5 ${(colW - 10) / 2} 0`} fill="none" stroke="var(--seal-paper)" strokeWidth="1.6" opacity="0.85">
              <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="3.2s" repeatCount="indefinite" />
            </path>
            <text x={colW * i + colW / 2} y={base - h - 10} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-main)">
              {m.ziweiPalace.replace("宮", "")}
            </text>
            <text x={colW * i + colW / 2} y={base + 18} textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
              {m.solarApprox.replace(/[^0-9]/g, "")}月
            </text>
          </g>
        );
      })}
      <path d={curve} fill="none" stroke="var(--accent-gold)" strokeWidth="2.4" strokeLinecap="round" />
      {months.map((m, i) => (
        <circle key={`lv-${i}`} cx={colW * i + colW / 2} cy={livingY(m.livingPct)} r="3" fill="var(--accent-gold)" stroke="var(--bg-page)" strokeWidth="1.4" />
      ))}
      <line x1="0" x2={W} y1={base} y2={base} stroke="var(--accent-gold-ornament)" strokeWidth="1.4" />
    </svg>
  );
}

const DECISIONS = ["換工作", "搬家", "告白", "創業", "簽約"] as const;
/** 十二月潮汐河：河岸蘆葦岸石、深淺水色、流線波光、月份浮標，河寬隨節奏 */
function MonthRiver({ months }: { months: MonthItem[] }) {
  const rowH = 132;
  const height = months.length * rowH + 48;
  const nodeX = (i: number) => 92 + Math.sin(i * 1.02) * 34;
  const nodeY = (i: number) => 60 + i * rowH;
  const widthOf = (favorability: string) =>
    favorability === "旺運" ? 80 : favorability === "宜守" ? 50 : 66;
  const smoothPath = (offsetX: number) => {
    const pts = months.map((_, i) => ({ x: nodeX(i) + offsetX, y: nodeY(i) }));
    const all = [{ x: pts[0].x, y: -30 }, ...pts, { x: pts[pts.length - 1].x, y: height + 30 }];
    let d = `M ${all[0].x} ${all[0].y}`;
    for (let i = 0; i < all.length - 1; i += 1) {
      const p0 = all[Math.max(0, i - 1)];
      const p1 = all[i];
      const p2 = all[i + 1];
      const p3 = all[Math.min(all.length - 1, i + 2)];
      d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6}, ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6}, ${p2.x} ${p2.y}`;
    }
    return d;
  };
  const wrap = (text: string, perLine: number) => {
    const lines: string[] = [];
    for (let i = 0; i < text.length; i += perLine) lines.push(text.slice(i, i + perLine));
    return lines.slice(0, 4);
  };
  return (
    <svg
      viewBox={`0 0 390 ${height}`}
      role="img"
      aria-label="十二流月潮汐河：沿河走一年，水寬隨水勢，朱砂大潮、青瓷平潮、金緩潮"
      className="mt-6 w-full"
    >
      <defs>
        <linearGradient id="river-deep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent-brand)" stopOpacity="0.5" />
          <stop offset="50%" stopColor="var(--accent-brand)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-brand)" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* 河岸沙洲 */}
      <path d={smoothPath(0)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="98" strokeLinecap="round" opacity="0.16" />
      <path d={smoothPath(-46)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      <path d={smoothPath(46)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      {/* 水體：逐段河寬隨節奏，深淺交替 */}
      {months.map((month, i) => {
        const y0 = i === 0 ? -24 : nodeY(i - 1);
        const x0 = i === 0 ? nodeX(0) : nodeX(i - 1);
        const midX = (x0 + nodeX(i)) / 2 + (i % 2 ? 10 : -10);
        return (
          <path
            key={`water-${i}`}
            d={`M ${x0} ${y0} Q ${midX} ${(y0 + nodeY(i)) / 2}, ${nodeX(i)} ${nodeY(i)}`}
            fill="none"
            stroke={i % 2 ? "var(--accent-brand)" : "url(#river-deep)"}
            strokeWidth={widthOf(month.favorability)}
            strokeLinecap="round"
            opacity={i % 2 ? 0.55 : 0.85}
          />
        );
      })}
      <path
        d={`M ${nodeX(months.length - 1)} ${nodeY(months.length - 1)} L ${nodeX(months.length - 1)} ${height + 24}`}
        fill="none"
        stroke="var(--accent-brand)"
        strokeWidth={widthOf(months[months.length - 1].favorability)}
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* 流線與波光 */}
      {[-20, 0, 20].map((offset, i) => (
        <path
          key={offset}
          d={smoothPath(offset)}
          fill="none"
          stroke="var(--seal-paper)"
          strokeWidth={i === 1 ? 2.4 : 1.6}
          strokeDasharray="3 18"
          strokeLinecap="round"
          opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-210" dur={`${5 + i * 1.6}s`} repeatCount="indefinite" />
        </path>
      ))}
      <path d={smoothPath(-9)} fill="none" stroke="var(--gold-on-dark)" strokeWidth="2" strokeDasharray="1 26" strokeLinecap="round" opacity="0.9">
        <animate attributeName="stroke-dashoffset" from="0" to="-270" dur="7s" repeatCount="indefinite" />
      </path>
      {/* 岸邊蘆葦、岸石、沙洲 */}
      {months.map((_, i) => (
        <g key={`bank-${i}`}>
          <g stroke="var(--accent-brand)" strokeWidth="1.6" opacity="0.6" fill="none">
            <path d={`M ${nodeX(i) - 52} ${nodeY(i) + 30} q -3 -16 -9 -23`} />
            <path d={`M ${nodeX(i) - 47} ${nodeY(i) + 32} q 0 -17 5 -25`} />
            <path d={`M ${nodeX(i) + 52} ${nodeY(i) - 34} q 3 -14 8 -20`} />
          </g>
          <ellipse cx={nodeX(i) - 30} cy={nodeY(i) + 52} rx="13" ry="5" fill="var(--accent-gold-ornament)" opacity="0.35" />
          <circle cx={nodeX(i) + 54} cy={nodeY(i) + 36} r="3.5" fill="var(--text-muted)" opacity="0.55" />
          <circle cx={nodeX(i) + 61} cy={nodeY(i) + 43} r="2.2" fill="var(--text-muted)" opacity="0.4" />
        </g>
      ))}
      {/* 月份浮標與岸邊白話 */}
      {months.map((month, i) => {
        const x = nodeX(i);
        const y = nodeY(i);
        const r = month.favorability === "旺運" ? 20 : month.favorability === "宜守" ? 14 : 17;
        return (
          <g key={`${month.solarApprox}-${month.ganZhi}`}>
            <line x1={x} y1={y - r - 12} x2={x} y2={y - r} stroke="var(--accent-gold-ornament)" strokeWidth="2" />
            <circle cx={x} cy={y - r - 14} r="3" fill="var(--accent-cinnabar)" />
            <circle cx={x} cy={y} r={r + 8} fill="none" stroke="var(--seal-paper)" strokeWidth="1.4" opacity="0.55" />
            <circle cx={x} cy={y} r={r} fill={favorColor(month.favorability)} stroke="var(--bg-page)" strokeWidth="3" />
            <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="15" fontWeight="600" fill="var(--seal-paper)">
              {month.ganZhi.slice(1)}
            </text>
            <text x="164" y={y - 24} fontSize="17" fontWeight="600" fill="var(--text-main)">
              {month.solarApprox}
              <tspan dx="8" fontSize="12.5" fontWeight="400" fill="var(--text-muted)">
                {month.ganZhi}・{month.favorability}
              </tspan>
            </text>
            {wrap(monthPlain(month), 14).map((line, li) => (
              <text key={li} x="164" y={y + 2 + li * 21} fontSize="13.5" fill="var(--text-secondary)">
                {line}
              </text>
            ))}
            <text x="164" y={y + 2 + Math.min(4, Math.ceil(monthPlain(month).length / 14)) * 21} fontSize="12" fill="var(--text-muted)">
              紫微{month.ziweiMonthLabel}門・{month.ziweiPalace}｜活盤{month.livingLabel}
            </text>
          </g>
        );
      })}
    </svg>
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
  const RITUAL_STEPS = ["刻船名", "定生辰", "啟航"];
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
            livingLabel: pct >= 58 ? "漲潮" : pct <= 42 ? "緩潮" : "平潮",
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
        timers.current.push(window.setTimeout(() => setCasting(1), 600));
        timers.current.push(window.setTimeout(() => setCasting(2), 1200));
        timers.current.push(window.setTimeout(() => setCasting(3), 1800));
        timers.current.push(window.setTimeout(reveal, 2400));
      }
    } catch {
      setCasting(-1);
      setError("查詢沒有完成，請確認出生日期後再試一次。");
    }
  }

  function downloadShareCard() {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // 墨金海報
    ctx.fillStyle = "rgb(17,16,14)";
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
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.font = "600 280px Georgia, serif";
    ctx.fillText("2027", 90, 420);
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.font = "600 66px 'Noto Serif TC', serif";
    ctx.fillText(`${result.name}的潮汐表`, 96, 560);
    ctx.font = "600 54px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.fillText(tideLabel, 96, 660);
    ctx.font = "42px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.fillText(`紫微流年命宮行入${result.ziweiPalace}・${result.astroLines[0] ?? ""}`, 96, 760);
    ctx.fillText(`屬${result.zodiac}・${result.taiSuiTypes.length ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、") : "今年不沖太歲"}`, 96, 840);
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.font = "600 44px Georgia, serif";
    ctx.fillText("G E N S H U", 96, 1000);
    ctx.font = "36px 'Noto Serif TC', serif";
    ctx.fillText("2027，你的大潮在哪個月？", 96, 1070);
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
    const text = `查完了，我 2027 大潮在${tm("旺運") || "平潮居多"}，緩潮在${tm("宜守")} || "無明顯緩潮月"}。${tideLabel}，屬${result.zodiac}${result.taiSuiTypes.length ? `，${result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、")}` : "，不沖太歲"}。你今年的大潮在哪個月？GENSHU 免費查 https://www.genshu.app/2027`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const wangMonths = result?.months.filter((m) => m.favorability === "旺運").length ?? 0;
  const shouMonths = result?.months.filter((m) => m.favorability === "宜守").length ?? 0;
  const tideLabel = !result
    ? ""
    : wangMonths >= 4
      ? "大潮段多的一年"
      : shouMonths >= 5
        ? "緩潮段多的一年"
        : "潮起潮落的一年";
  const tideMonths = (fav: string) =>
    result?.months.filter((m) => m.favorability === fav).map((m) => m.solarApprox).join("、") ?? "";
  const decisionMonths = result
    ? result.months.filter(
        (m) => m.favorability === "旺運" || (m.favorability !== "宜守" && m.livingLabel === "漲潮")
      )
    : [];
  const stage = result ? (riverSeen ? 3 : 2) : 1;
  const STAGES = ["入場", "起盤", "潮汐", "證據"];

  const agreeMonths = result?.months.filter((m) => m.favorability === "旺運" && m.livingLabel === "漲潮") ?? [];
  const cautionMonths = result?.months.filter((m) => m.favorability === "宜守" && m.livingLabel === "緩潮") ?? [];
  const mainPalace = result ? palacePlain(result.ziweiPalace) : null;
  const taiSuiPlain =
    result && result.taiSuiTypes.length
      ? TAI_SUI_PLAIN[result.taiSuiTypes[0].includes("自刑") ? "值太歲" : result.taiSuiTypes[0].slice(0, 3)] ?? TAI_SUI_PLAIN["平順"]
      : TAI_SUI_PLAIN["平順"];

  return (
    <div className="space-y-14">
      {/* 四關輕提示：不搶主角 */}
      <nav
        aria-label="閱讀進度"
        className="sticky top-[68px] z-20 -mx-1 flex items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 shadow-[0_10px_30px_-18px_var(--accent-brand)]"
      >
        {STAGES.map((label, i) => (
          <span key={label} className="flex items-center gap-1">
            <span
              aria-current={i === stage ? "step" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] ${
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
          三步，攤開你的潮汐表
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-[1.9] text-[var(--text-secondary)]">
          先刻船名，再定生辰，最後啟航。名字會用姓名學真算，只留在這台裝置；出生時間不確定也可以，差別我們會老實標明。查完先給白話結論，術語都收在摺疊裡，想看再打開。
        </p>
        <ol aria-label="起盤三步" className="mt-6 flex items-center gap-2">
          {RITUAL_STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2" aria-current={i === ritualStep ? "step" : undefined}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border font-serif-editorial text-[15px] ${i < ritualStep ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-[var(--bg-page)]" : i === ritualStep ? "border-[var(--accent-cinnabar)] text-[var(--accent-cinnabar)]" : "border-[var(--border-subtle)] text-[var(--text-muted)]"}`}>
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

          <div aria-live="polite" className="relative mb-7 overflow-hidden rounded-lg px-5 py-5 text-center" style={{ background: "rgb(17,16,14)", color: "var(--seal-paper)" }}>
            <svg aria-hidden="true" viewBox="0 0 600 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full opacity-70">
              <path d="M0,80 C120,45 240,95 360,65 C460,42 540,70 600,55 L600,120 L0,120 Z" fill="var(--accent-brand)" opacity="0.45" />
              <path d="M40,112 C180,82 320,104 560,78" fill="none" stroke="var(--gold-on-dark)" strokeWidth="1.5" />
            </svg>
            <p className="relative text-[12px] tracking-[0.42em] opacity-60">GENSHU・船名</p>
            <p className="font-serif-editorial relative mt-2 min-h-[44px] text-[34px] font-medium leading-tight tracking-[0.14em]">
              {name.trim() || "你的名字"}
            </p>
            <p className="relative mt-1 text-[13px] opacity-70">
              {validDate ? `${date.replace(/-/g, " / ")}${time ? `・${time}` : "・時辰未定"}・${gender === "female" ? "女" : "男"}` : "寫下名字與生日，船就靠岸了"}
            </p>
          </div>
          <div className="space-y-5">
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">壹・你的名字</span>
              <input
                type="text"
                value={name}
                maxLength={24}
                autoComplete="name"
                placeholder="名字或暱稱，刻上船名"
                onChange={(e) => setName(e.target.value)}
                aria-label="你的名字"
                className="mingli-field min-h-[44px] w-44 rounded-lg px-3 text-base sm:w-56"
              />
            </label>
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">貳・出生日期</span>
              <input
                type="date"
                value={date}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDate(e.target.value)}
                aria-label="出生日期"
                className="mingli-field min-h-[44px] rounded-lg px-3 text-base"
              />
            </label>
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">出生時間（不確定也可以）</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                aria-label="出生時間，不確定可不填"
                className="mingli-field min-h-[44px] rounded-lg px-3 text-base"
              />
            </label>
            <div className="flex items-center justify-between gap-4">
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
            className="mt-7 min-h-[56px] w-full rounded-full bg-[var(--text-main)] text-[17px] font-semibold tracking-[0.12em] text-[var(--bg-page)] disabled:opacity-40"
          >
            {busy ? "正在起盤…" : ritualStep === 0 ? "先刻下你的船名" : ritualStep === 1 ? "再定下你的生辰" : "參・啟航，免費看潮汐表"}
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
                  className={`font-serif-editorial text-[16px] tracking-[0.14em] transition-opacity duration-500 ${
                    i <= casting ? "text-[var(--text-main)] opacity-100" : "text-[var(--text-muted)] opacity-35"
                  }`}
                >
                  {line}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => pendingReveal.current?.()}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] px-6 text-[14px] text-[var(--text-muted)]"
            >
              跳過，直接看潮汐表
            </button>
          </div>
        ) : null}
      </section>

      {result ? (
        <div ref={resultRef} className="scroll-mt-24 space-y-16">
          {/* 潮汐揭曉：水柱＋活盤金線＋流月門，結論一句先行 */}
          <section aria-label="2027 潮汐表" className="relative text-center">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">
              潮汐表・{result.name}的 2027
            </p>
            <h2 className="font-serif-editorial mt-4 text-[34px] font-semibold leading-snug sm:text-[42px]">
              {tideLabel}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-left text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              大潮在{tideMonths("旺運") || "平潮居多"}，緩潮在{tideMonths("宜守") || "無明顯緩潮月"}。
              八字流月定水勢，柱頂是紫微流月門，金線是活盤曲線——三套並列、標明來源，不合成一個分數。
              太歲只是表上其中一欄，證據攤開在下面。
            </p>
            <div className="mx-auto max-w-xl">
              <PlainBlock title="白話先說・不用懂術語">
                <p>
                  {result.name}，你今年的主題是「{mainPalace?.theme}」。{mainPalace?.life}
                  大潮月（{tideMonths("旺運") || "今年平潮居多"}）適合把重要的事往前推；
                  緩潮月（{tideMonths("宜守") || "無明顯緩潮月"}）先整理、休息、把準備做足。
                  {result.taiSuiTypes.length ? `太歲方面你帶${result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、")}，只是提醒你今年變動或摩擦多一點，不是整年倒楣。` : "今年你不沖太歲，節奏相對平穩，適合把長期計畫往前推一格。"}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    ["工作與錢", wangMonths ? `大事排在大潮月談，緩潮月只做準備與對帳。` : "今年靠穩定累積，不靠爆發，現金流留緩衝。"],
                    ["關係與家人", `今年「${mainPalace?.theme}」最有感，重要話在大潮月說，緩潮月少吵架多傾聽。`],
                    ["身體與節奏", shouMonths ? `緩潮月是身體的靠港期，睡眠與健康檢查排進去。` : "節奏平穩也要留白，別把行事曆塞滿。"],
                  ].map(([t, b]) => (
                    <div key={t} className="border-l-2 border-[var(--accent-brand)] pl-3">
                      <p className="font-serif-editorial text-[15px] font-medium text-[var(--text-main)]">{t}</p>
                      <p className="mt-1 text-[14px] leading-[1.85]">{b}</p>
                    </div>
                  ))}
                </div>
              </PlainBlock>
            </div>
            <TideTable months={result.months} />
            <p className="mt-2 text-[12px] text-[var(--text-muted)]">
              朱砂大潮・青瓷平潮・金緩潮（八字流月）｜金線活盤曲線｜柱頂紫微流月門
            </p>
            <div className="mx-auto mt-6 max-w-xl text-left">
              <p className="font-serif-editorial text-[18px] font-medium">今年的一個決定，放哪個月順水？</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="選一個決定">
                {DECISIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDecision(d)}
                    aria-pressed={decision === d}
                    className={`min-h-[44px] rounded-full border px-5 text-[15px] ${
                      decision === d
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
                {decisionMonths.length
                  ? `${decision}放在${decisionMonths.map((m) => m.solarApprox).join("、")}較順水——八字流月水勢與活盤曲線同向的月份。緩潮月先靠港，把準備做足再出海。月份是節奏參考，不保證結果。`
                  : `${decision}今年沒有明顯大潮月，平潮月慢慢推也可以，緩潮月先靠港準備。月份是節奏參考，不保證結果。`}
                {DECISION_PLAIN[decision] ? ` ${DECISION_PLAIN[decision].push}${DECISION_PLAIN[decision].wait}` : ""}
              </p>
            </div>
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)] text-left">
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">八字・風向</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  {result.baziGanZhi}・日主{result.dayMaster}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">紫微・主門</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  流年命宮・{result.ziweiPalace}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">姓名學・船名</p>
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

          <Year2027Topics topics={result.topics} />

          {/* 三系統 */}
          <section aria-label="證據：各系統並列" className="space-y-14">
            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="壹" eyebrow="八字・風向" title={`流年${result.baziGanZhi}，與你的日主相遇`} />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                風向：{result.baziFavorability ? `今年對日主${result.dayMaster}是${result.baziFavorability}的年份` : `丁火未土，與日主${result.dayMaster}相遇`}
              </p>
              <PlainBlock title="白話翻譯">
                <p>{ELEMENT_PLAIN[result.dayElement] ?? ""}</p>
                <p className="mt-2">
                  {result.baziFavorability.includes("喜用")
                    ? "今年的氣場站在你這邊，適合主動爭取：談升遷、接新案、把想法說出來，被看見的機率比平常高。"
                    : result.baziFavorability.includes("忌神")
                      ? "今年的氣場比較考驗你，不適合硬碰硬。守住現金流與健康，把大事拆小步，過了緩潮段再加速。"
                      : "今年氣場中性，好壞多半看你自己的選擇。把節奏排好，大潮月發力、緩潮月休息，就是最好的用法。"}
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
                <p className="mt-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">{result.baziSummary}</p>
              ) : null}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {result.baziOpportunities ? (
                  <div className="border-l-2 border-[var(--accent-brand)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-brand)]">適合推進</p>
                    <p className="mt-2 text-[15px] leading-[1.9]">{result.baziOpportunities}</p>
                  </div>
                ) : null}
                {result.baziRisks ? (
                  <div className="border-l-2 border-[var(--accent-gold-ornament)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-gold)]">慢行留意</p>
                    <p className="mt-2 text-[15px] leading-[1.9]">{result.baziRisks}</p>
                  </div>
                ) : null}
              </div>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="貳" eyebrow="紫微・十二扇門" title={`今年的主門：${result.ziweiPalace}`} />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                流年命宮推開{result.ziweiPalace}這扇門，大限同時行{result.ziweiDecadal}；四化是四把鑰匙，流月逐月換門
              </p>
              <PlainBlock title="白話翻譯">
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
              <ul aria-label="紫微流月門" className="mt-5 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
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
              <ChapterHead mark="參" eyebrow="占星・行運" title="木星與土星，今年走在哪裡" />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                天象：{result.astroLines.join("；")}
              </p>
              <PlainBlock title="白話翻譯">
                <p>木星管擴張與好運，走到哪裡，哪裡的門比較容易開；土星管責任與考驗，走到哪裡，哪裡就要認真打地基。今年木星在{signOf(result.jupiterLon)}座、土星在{signOf(result.saturnLon)}座，看看它們有沒有碰到你的本命行星——有碰到，就是今年特別有感的領域，細節收在摺疊裡。</p>
              </PlainBlock>
              <div className="mt-7">
                <OrbitChart jupiterLon={result.jupiterLon} saturnLon={result.saturnLon} />
                <p className="mt-2 text-center text-[12px] text-[var(--text-muted)]">2027 年中黃道位置・實算行運</p>
              </div>
              <div className="mt-6 space-y-2">
                {result.astroLines.map((line) => (
                  <p key={line} className="font-serif-editorial text-center text-[17px] font-medium">{line}</p>
                ))}
              </div>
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
                <p className="mt-6 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  年中木星、土星與本命行星沒有緊密相位，今年的推力多半來自日常選擇，慢慢走也算數。
                </p>
              )}
            </article>
            <article className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="肆" eyebrow="人類圖・行運" title={`${result.hdType}，今年被接通的開關`} />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                {result.hdProfile}・{result.hdAuthority}
              </p>
              <PlainBlock title="白話翻譯">
                <p>你是{result.hdType}。{HD_PLAIN[result.hdType] ?? ""}做大決定時，聽{result.hdAuthority}的訊號，不要只用腦袋硬想。今年有些月份行運會暫時接通你的通道，那幾個月做事會比較順、靈感比較多。</p>
              </PlainBlock>
              <p className="mt-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
                策略：{result.hdStrategy}。2027 行運逐月掃過你的閘門，被接通的月份，潮汐河岸邊有標活盤漲緩。
              </p>
              <details className="mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  術語與細節：行運閘門與通道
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
              <ChapterHead mark="伍" eyebrow="姓名學・船名" title={`「${result.name}」刻在船頭`} />
              <p className="mt-4 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
                名字不是裝飾：康熙筆畫五格三才真算，人格{result.nameRenGe}、總格{result.nameZongGe}，三才{result.nameSanCai}。
              </p>
              <PlainBlock title="白話翻譯">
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
              <p className="mt-4 text-[14px] tracking-wide text-[var(--text-muted)]">
                {result.name}屬{result.zodiac}（{result.birthYearGanZhi}）
                {result.taiSuiTypes.length > 1 ? `・同時帶${result.taiSuiTypes.slice(1).map((t) => t.replace(/（.*）/g, "")).join("、")}` : ""}
              </p>
              <div className="mx-auto mt-2 max-w-[300px]">
                <Year2027TaiSuiRing userZhi={result.userZhi} relation={result.taiSuiRelation} />
              </div>
              <p className="text-[15px] leading-[1.95] text-[var(--text-secondary)]">{taiSuiPlain.body}</p>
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
            <div className="mt-4 space-y-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              <p>
                {agreeMonths.length
                  ? `八字與活盤同向看好的月份是${agreeMonths.map((m) => m.solarApprox).join("、")}——兩套系統點頭的月份，適合把最重要的事排進去。`
                  : "今年八字與活盤沒有同時大聲說好的月份，代表節奏偏穩，適合小步推進、不必等完美時機。"}
              </p>
              <p>
                {cautionMonths.length
                  ? `兩套都提醒慢行的月份是${cautionMonths.map((m) => m.solarApprox).join("、")}——這幾個月先靠港，簽約與大額支出多看一眼。`
                  : "沒有兩套系統同時警告的月份，日常留意即可，不用自己嚇自己。"}
              </p>
              <p>紫微說今年的主題是「{mainPalace?.theme}」，八字說今年的風向是{result.baziFavorability || "中性"}，太歲只是其中一欄提醒。三套說法不同，是因為看的角度不同——就像天氣預報、潮汐表與航海圖，本來就該一起看。</p>
            </div>
          </section>

          {/* 十二月潮汐河 */}
          {result.months.length ? (
            <section ref={riverRef} aria-label="十二流月節奏">
              <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">潮汐河</p>
              <h3 className="font-serif-editorial mt-2 text-[26px] font-medium leading-snug">十二個月，沿潮汐河走</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                沿河走一年：水寬隨水勢，大潮段水寬、緩潮段水窄。依節氣流月干支排列，立春換年；朱砂大潮、青瓷平潮、金緩潮，岸邊標紫微流月門與活盤漲緩。
              </p>
              <MonthRiver months={result.months} />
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
              onClick={downloadShareCard}
              className="min-h-[54px] w-full rounded-full border border-[var(--accent-brand)] text-[16px] font-medium tracking-[0.1em] text-[var(--accent-brand)]"
            >
              下載{result.name}的 2027 分享卡
            </button>
            <button
              type="button"
              onClick={copyShareText}
              className="min-h-[54px] w-full rounded-full border border-[var(--border-subtle)] text-[16px] font-medium tracking-[0.1em] text-[var(--text-secondary)]"
            >
              {copied ? "分享文案已複製" : "複製分享文案（Threads／IG）"}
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
        </div>
      ) : null}
    </div>
  );
}
