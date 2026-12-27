"use client";

import React from "react";
import { MascotBubble, type YearMascotId } from "./Year2027Mascots";
import { Reveal } from "./Year2027Motion";

/**
 * 2027 六件大事：戀愛／金錢／事業／健康／家庭人際／學習成長。
 * 結構借 GitHub 命理專案的證據流水線（本命底盤→流年觸發→月份窗口→一個行動），
 * 斷語全為 GENSHU 自寫模板；三系統並列標來源，不合成假分數。
 * 月份窗口取八字流月 domainScores 排序的定性結果（推進／慢行），不上畫面分數。
 */

export interface TopicMonth {
  solarApprox: string;
  ganTenGod: string;
  zhiTenGod: string;
  shenShaTags: string[];
  ziweiPalace: string;
  favorability: string;
  domain?: { career: number; wealth: number; love: number; health: number };
}

export interface TopicAstro {
  label: string;
  sign: string;
  house: number;
  aspects: string[];
}

export interface TopicInput {
  gender: "female" | "male";
  annualGanTenGod: string;
  annualZhiTenGod: string;
  favorability: string;
  spouseTenGod: string;
  shenShaNames: string[];
  months: TopicMonth[];
  palaces: { name: string; stars: string[] }[];
  mutagens: string[];
  flowStars: { name: string; palaceName: string }[];
  yearlyPalace: string;
  astro: TopicAstro[];
}

interface Evidence {
  system: string;
  text: string;
  polarity: "support" | "friction" | "mixed";
}

export interface TopicCard {
  key: string;
  title: string;
  question: string;
  conclusion: string;
  strength: string;
  pushMonths: string;
  slowMonths: string;
  action: string;
  evidence: Evidence[];
}

const TEN_GOD_PLAIN: Record<string, string> = {
  正財: "正財主穩定收入與踏實關係",
  偏財: "偏財主機會財與人緣財",
  正官: "正官主職位、名分與規矩",
  七殺: "七殺主壓力、競爭與扛責",
  正印: "正印主平台、證照與長輩貴人",
  偏印: "偏印主冷門專長與獨處思考",
  食神: "食神主作品、享受與口福",
  傷官: "傷官主才華輸出與不服體制",
  比肩: "比肩主同儕、合夥與自我主張",
  劫財: "劫財主分財、競爭與朋友往來",
};

function palaceStars(input: TopicInput, palace: string): string {
  const p = input.palaces.find((x) => x.name === palace || x.name === `${palace}宮`);
  return p && p.stars.length ? p.stars.join("、") : "空宮，借對宮星曜";
}

function mutagenIn(input: TopicInput, palace: string): string[] {
  return input.mutagens.filter((m) => {
    const star = m.replace(/化[祿權科忌]$/, "");
    const p = input.palaces.find((x) => x.stars.includes(star));
    return p && (p.name === palace || p.name === `${palace}宮`);
  });
}

function flowIn(input: TopicInput, palace: string): string[] {
  return input.flowStars
    .filter((s) => s.palaceName === palace || s.palaceName === `${palace}宮`)
    .map((s) => s.name);
}

function domainMonths(input: TopicInput, key: "career" | "wealth" | "love" | "health") {
  const scored = input.months
    .map((m, i) => ({ m, i, v: m.domain?.[key] ?? 0 }))
    .filter((x) => x.m.domain);
  if (!scored.length) return { push: "", slow: "" };
  const sorted = [...scored].sort((a, b) => b.v - a.v);
  const push = sorted.slice(0, 2).sort((a, b) => a.i - b.i).map((x) => x.m.solarApprox).join("、");
  const slow = sorted[sorted.length - 1].m.solarApprox;
  return { push, slow };
}

function tenGodMonths(input: TopicInput, gods: string[]) {
  const hit = input.months.filter(
    (m) => gods.includes(m.ganTenGod) || gods.includes(m.zhiTenGod)
  );
  const push = hit.filter((m) => m.favorability !== "宜守").slice(0, 3).map((m) => m.solarApprox).join("、");
  const slow = input.months.filter((m) => m.favorability === "宜守").slice(0, 2).map((m) => m.solarApprox).join("、");
  return { push, slow };
}

function strengthOf(evidence: Evidence[]): string {
  const support = evidence.filter((e) => e.polarity === "support").length;
  const friction = evidence.filter((e) => e.polarity === "friction").length;
  if (support >= 2 && friction === 0) return "今年重點・順手";
  if (friction >= 2 && support === 0) return "今年功課・留意";
  if (support >= 1 && friction >= 1) return "有推有拉・看月份";
  return "輕觸動・照常走";
}

function astroEvidence(input: TopicInput, labels: string[], houses: number[], housePlain: string): Evidence[] {
  const out: Evidence[] = [];
  for (const a of input.astro.filter((x) => labels.includes(x.label))) {
    if (houses.includes(a.house)) {
      out.push({
        system: "占星",
        text: `行運${a.label}今年行經你的第 ${a.house} 宮（${housePlain}），這個領域被點亮。`,
        polarity: a.label === "土星" ? "friction" : "support",
      });
    }
    for (const asp of a.aspects.slice(0, 1)) {
      out.push({ system: "占星", text: asp, polarity: asp.includes("刑") || asp.includes("沖相") ? "friction" : "support" });
    }
  }
  return out;
}

export function buildTopics(input: TopicInput): TopicCard[] {
  const annualGods = [input.annualGanTenGod, input.annualZhiTenGod].filter(Boolean);
  const hasGod = (...gods: string[]) => annualGods.some((g) => gods.includes(g));
  const peach = input.shenShaNames.some((s) => s.includes("桃花"));
  const wenChang = input.shenShaNames.some((s) => s.includes("文昌"));
  const spouseGod = input.gender === "male" ? ["正財", "偏財"] : ["正官", "七殺"];

  const cards: TopicCard[] = [];

  // 戀愛感情
  {
    const ev: Evidence[] = [];
    if (hasGod(...spouseGod)) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，配偶星被引動（${spouseGod.map((g) => TEN_GOD_PLAIN[g]).join("；")}），關係議題浮上檯面。`, polarity: "support" });
    else ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，配偶星未被直接引動；日支夫妻宮藏${input.spouseTenGod}，是你的關係底色。`, polarity: "mixed" });
    if (peach) ev.push({ system: "八字", text: "原局帶桃花，被注意、認識新的人的機會比平常多；桃花是人緣，不保證脫單。", polarity: "support" });
    const mut = mutagenIn(input, "夫妻");
    ev.push({ system: "紫微", text: `夫妻宮坐${palaceStars(input, "夫妻")}${mut.length ? `，流年${mut.join("、")}落入` : ""}${input.yearlyPalace.includes("夫妻") ? "，流年命宮正走夫妻宮" : ""}。`, polarity: mut.some((m) => m.includes("化忌")) ? "friction" : mut.length ? "support" : "mixed" });
    ev.push(...astroEvidence(input, ["金星", "木星", "土星"], [5, 7], "戀愛與伴侶"));
    const dm = domainMonths(input, "love");
    cards.push({
      key: "love", title: "戀愛感情", question: "今年，愛情走到哪一步？",
      conclusion: hasGod(...spouseGod)
        ? "今年感情不是背景音樂，是主線之一：單身者容易遇到認真的人，有伴者適合談定下來的大事。"
        : "今年感情偏細水長流：把日子過好、把話說清楚，關係自然往前，不用急著證明什麼。",
      strength: strengthOf(ev), pushMonths: dm.push, slowMonths: dm.slow,
      action: "推進月把一句真心話說出口；慢行月先傾聽，不在情緒高點逼答案。",
      evidence: ev,
    });
  }

  // 金錢財運
  {
    const ev: Evidence[] = [];
    if (hasGod("正財", "偏財")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，財星透出，錢的進出今年特別有感。`, polarity: input.favorability.includes("忌") ? "friction" : "support" });
    else if (hasGod("食神", "傷官")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，食傷生財：今年靠作品與專業換收入，先有輸出才有進帳。`, polarity: "support" });
    else if (hasGod("比肩", "劫財")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，比劫之年：合夥與朋友金錢往來把帳目講清，分財先講規則。`, polarity: "friction" });
    else ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，財星未直接透出，今年錢靠本業累積，不靠意外之財。`, polarity: "mixed" });
    const mut = mutagenIn(input, "財帛");
    ev.push({ system: "紫微", text: `財帛宮坐${palaceStars(input, "財帛")}${mut.length ? `，流年${mut.join("、")}落入` : ""}。太陰化祿之年，適合細水長流存下來。`, polarity: mut.some((m) => m.includes("化忌")) ? "friction" : mut.length ? "support" : "mixed" });
    ev.push(...astroEvidence(input, ["木星", "金星", "土星"], [2, 8], "收入與共享財務"));
    const dm = domainMonths(input, "wealth");
    cards.push({
      key: "money", title: "金錢財運", question: "今年，錢從哪裡來、往哪裡去？",
      conclusion: hasGod("正財", "偏財")
        ? "今年財星被點亮，收入機會比平常多；同時支出也會跟著放大，先定儲蓄規則再花。"
        : "今年不是暴富年，是把錢管好的年：收入來源排整齊、預算留緩衝，帳目清楚心就安。",
      strength: strengthOf(ev), pushMonths: dm.push, slowMonths: dm.slow,
      action: "推進月談加薪、接案、定價；慢行月只對帳與還款，不做大額決定。以上是節奏參考，不構成投資建議。",
      evidence: ev,
    });
  }

  // 事業工作
  {
    const ev: Evidence[] = [];
    if (hasGod("正官", "七殺")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，官殺之年：職位、權責與考核浮上來，扛得住就上位。`, polarity: "support" });
    else if (hasGod("食神", "傷官")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，食傷之年：靠作品說話，代表作比應酬更能替你開門。`, polarity: "support" });
    else if (hasGod("正印", "偏印")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，印星之年：平台、證照與長輩貴人是今年的助力。`, polarity: "support" });
    else ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，今年工作靠累積口碑，穩扎穩打比搶快更有效。`, polarity: "mixed" });
    const mut = mutagenIn(input, "官祿");
    ev.push({ system: "紫微", text: `官祿宮坐${palaceStars(input, "官祿")}${mut.length ? `，流年${mut.join("、")}落入` : ""}。天機化科之年，靠規劃與資訊被看見。`, polarity: mut.some((m) => m.includes("化忌")) ? "friction" : mut.length ? "support" : "mixed" });
    ev.push(...astroEvidence(input, ["木星", "土星"], [10, 6], "事業與日常工作"));
    const dm = domainMonths(input, "career");
    cards.push({
      key: "career", title: "事業工作", question: "今年，工作往哪裡走？",
      conclusion: hasGod("正官", "七殺")
        ? "今年是扛責上位年：責任變重是訊號，不是懲罰；把代表作做出來，位置自己會來。"
        : "今年事業靠輸出與口碑：少一點內耗，多交一件拿得出手的作品。",
      strength: strengthOf(ev), pushMonths: dm.push, slowMonths: dm.slow,
      action: "推進月投履歷、談條件、上線新專案；慢行月補技能與人脈，不裸辭。",
      evidence: ev,
    });
  }

  // 健康作息
  {
    const ev: Evidence[] = [];
    ev.push({ system: "八字", text: `流年丁未火土偏燥，流年走${annualGods.join("、")}；今年身體的小訊號多半來自睡眠與壓力，先顧作息。`, polarity: input.favorability.includes("忌") ? "friction" : "mixed" });
    const mut = mutagenIn(input, "疾厄");
    ev.push({ system: "紫微", text: `疾厄宮坐${palaceStars(input, "疾厄")}${mut.length ? `，流年${mut.join("、")}落入` : ""}。看的是哪個生活面向在耗你，不作疾病預言。`, polarity: mut.some((m) => m.includes("化忌")) ? "friction" : "mixed" });
    ev.push(...astroEvidence(input, ["土星", "火星", "木星"], [6, 1, 12], "健康習慣與身體"));
    const dm = domainMonths(input, "health");
    cards.push({
      key: "health", title: "健康作息", question: "今年，身體要你注意什麼？",
      conclusion: "今年健康的主題是節奏：睡飽、動起來、把健康檢查排進日曆，比任何補品都有效。",
      strength: strengthOf(ev), pushMonths: dm.push, slowMonths: dm.slow,
      action: "慢行月排健康檢查與固定睡眠時間；身體不舒服就就醫，命盤不取代醫療。",
      evidence: ev,
    });
  }

  // 家庭人際
  {
    const ev: Evidence[] = [];
    if (hasGod("正印", "偏印")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，印星之年：長輩、家人與靠山議題浮現，禮數做足有回報。`, polarity: "support" });
    else if (hasGod("比肩", "劫財")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，比劫之年：朋友與同儕往來熱絡，界線先講清，感情不傷。`, polarity: "mixed" });
    else ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，今年人際照常經營，重要的人多陪一點就夠。`, polarity: "mixed" });
    const mut = [...mutagenIn(input, "田宅"), ...mutagenIn(input, "父母")];
    ev.push({ system: "紫微", text: `田宅宮坐${palaceStars(input, "田宅")}、父母宮坐${palaceStars(input, "父母")}${mut.length ? `，流年${mut.join("、")}落入` : ""}。家穩了，外面的事穩一半。`, polarity: mut.some((m) => m.includes("化忌")) ? "friction" : mut.length ? "support" : "mixed" });
    ev.push(...astroEvidence(input, ["土星", "木星"], [4, 11], "家庭與社群"));
    const tm = tenGodMonths(input, ["正印", "偏印", "比肩"]);
    cards.push({
      key: "family", title: "家庭人際", question: "今年，和家人朋友怎麼相處？",
      conclusion: "今年適合把關係排順序：家人多陪、朋友講清界線、舊人情慢慢還，日子會輕很多。",
      strength: strengthOf(ev), pushMonths: tm.push, slowMonths: tm.slow,
      action: "推進月安排家庭聚會與重要拜訪；慢行月少捲入是非，訊息留文字紀錄。",
      evidence: ev,
    });
  }

  // 學習成長
  {
    const ev: Evidence[] = [];
    if (hasGod("正印", "偏印", "食神", "傷官")) ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，印星與食傷主學習與輸出，今年學的東西容易變成資產。`, polarity: "support" });
    else ev.push({ system: "八字", text: `流年走${annualGods.join("、")}，今年學習靠紀律：每天一小步，比週末爆衝有效。`, polarity: "mixed" });
    if (wenChang) ev.push({ system: "八字", text: "原局帶文昌，考試、寫作與證照是你的加分項。", polarity: "support" });
    const mut = [...mutagenIn(input, "福德"), ...mutagenIn(input, "父母")];
    ev.push({ system: "紫微", text: `福德宮坐${palaceStars(input, "福德")}${mut.length ? `，流年${mut.join("、")}落入` : ""}。心情穩，學什麼都快。`, polarity: mut.length ? "support" : "mixed" });
    ev.push(...astroEvidence(input, ["木星"], [9, 3], "學習與遠行"));
    const tm = tenGodMonths(input, ["正印", "偏印", "食神", "傷官"]);
    cards.push({
      key: "study", title: "學習成長", question: "今年，學什麼最划算？",
      conclusion: "今年適合學一件能長期複利的事：語言、專業證照或一門手藝，學完要輸出，不要只收藏課程。",
      strength: strengthOf(ev), pushMonths: tm.push, slowMonths: tm.slow,
      action: "推進月報名、考試、發表作品；慢行月複習整理，把筆記變成自己的話。",
      evidence: ev,
    });
  }

  return cards;
}

const TOPIC_NARRATOR: Record<string, { id: YearMascotId; line: string }> = {
  love: { id: "xuanhu", line: "嚶嗚，戀愛這張我講。先看結論，桃花與夫妻宮的依據在下面，自己驗證。" },
  money: { id: "yaoni", line: "汪嗚，錢的事我守著。順勢月談錢、慢行月對帳，現金流留緩衝就不慌。" },
  career: { id: "xuanhu", line: "嚶嗚，事業看官祿與十神。今年把代表作做出來，比到處應酬有效。" },
  health: { id: "yaoni", line: "汪嗚，身體先顧好。慢行月是休整期，睡眠與檢查排進日曆，我陪你。" },
  family: { id: "shuhe", line: "啾啾，家人朋友的事，重要話挑推進月說。準時出現，比什麼都重要。" },
  study: { id: "shuhe", line: "啾啾，學習看文昌與印星。今年學什麼最划算，我幫你把月份排好。" },
};

export function Year2027Topics({ topics, focusTopic }: { topics: TopicCard[]; focusTopic?: string | null }) {
  return (
    <section aria-label="2027 六件大事" className="space-y-5">
      <div className="text-center">
        <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">六件大事・逐項看</p>
        <h3 className="font-serif-editorial mt-2 text-[24px] font-medium leading-snug">
          戀愛、金錢、事業，今年各自走到哪？
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-left text-[14px] leading-[1.85] text-[var(--text-secondary)]">
          每張卡由一位靈獸陪你看，三套系統並列標來源，不合成一個分數；強度標籤依證據同向程度計算，點開依據看得到為什麼。
          月份是推進與慢行的節奏參考，不保證結果。看完把你最有感的那件貼出去，朋友會接話。
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {topics.map((t, ti) => (
          <Reveal
            as="article"
            delay={(ti % 2) * 90}
            key={t.key}
            id={`topic-${t.key}`}
            className={`scroll-mt-28 border bg-[var(--bg-card)] p-5 text-left ${
              focusTopic === t.key
                ? "border-[var(--accent-cinnabar)] shadow-[0_18px_44px_-24px_var(--accent-cinnabar)]"
                : "border-[var(--border-subtle)]"
            }`}
          >
            {focusTopic === t.key ? (
              <p className="mb-3 inline-block rounded-full bg-[var(--accent-cinnabar)] px-3 py-1 text-[12.5px] font-medium text-[var(--bg-page)]">
                你投票先看的這件
              </p>
            ) : null}
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="font-serif-editorial text-[19px] font-medium">{t.title}</h4>
              <span className="shrink-0 text-[12px] font-medium tracking-[0.14em] text-[var(--accent-brand)]">{t.strength}</span>
            </div>
            <p className="mt-1 text-[13px] text-[var(--text-muted)]">{t.question}</p>
            {TOPIC_NARRATOR[t.key] ? (
              <div className="mt-3">
                <MascotBubble id={TOPIC_NARRATOR[t.key].id} compact>
                  {TOPIC_NARRATOR[t.key].line}
                </MascotBubble>
              </div>
            ) : null}
            <p className="font-serif-editorial mt-3 max-w-[32em] text-pretty text-[17px] font-medium leading-[1.8] text-[var(--text-main)]">{t.conclusion}</p>
            <p className="mt-3 text-[14px] leading-[1.85] text-[var(--text-secondary)]">
              {t.pushMonths ? <>順勢月份：<span className="font-medium text-[var(--accent-cinnabar)]">{t.pushMonths}</span>。</> : null}
              {t.slowMonths ? <>慢行月份：<span className="font-medium text-[var(--accent-gold)]">{t.slowMonths}</span>。</> : null}
            </p>
            <p className="mt-2 border-l-2 border-[var(--accent-brand)] pl-3 text-[14px] leading-[1.85] text-[var(--text-secondary)]">
              {t.action}
            </p>
            <details className="mt-4">
              <summary className="min-h-[40px] cursor-pointer text-[13px] font-medium tracking-[0.14em] text-[var(--accent-gold)]">
                依據・三系統並列
              </summary>
              <ul className="mt-2 space-y-2">
                {t.evidence.map((e, i) => (
                  <li key={i} className="text-[13.5px] leading-[1.85] text-[var(--text-secondary)]">
                    <span className="font-medium text-[var(--text-main)]">{e.system}</span>：{e.text}
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </div>
      <p className="text-[12.5px] leading-relaxed text-[var(--text-muted)]">
        方法說明：八字流年以立春換年、紫微流年以農曆正月初一換年、占星以行星實際位置為準，三軌日期不同屬正常。
        健康與財務內容為生活節奏參考，不構成醫療或投資建議。
      </p>
    </section>
  );
}
