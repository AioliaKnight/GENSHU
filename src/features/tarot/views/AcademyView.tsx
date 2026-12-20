"use client";

import React, { useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK } from "../core";
import { useTarotApp } from "../app/TarotProvider";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  HelpCircle,
  RefreshCw,
} from "lucide-react";

const DECK_PILLARS = [
  {
    title: "大阿爾克那 · 22 張",
    tag: "人生課題與靈魂原型",
    desc: "從 0 號《愚者》出發至 XXI《世界》圓滿，象徵重大生命階段、內在轉化與無法迴避的核心課題。",
    sampleId: "major-0",
  },
  {
    title: "權杖（火）· 14 張",
    tag: "行動、熱情與創造力",
    desc: "對應火元素，掌管企圖心、職涯衝勁、靈感啟動與克服阻力的意志能量。",
    sampleId: "wands-1",
  },
  {
    title: "聖杯（水）· 14 張",
    tag: "情感、直覺與親密關係",
    desc: "對應水元素，描繪愛情流動、情緒共鳴、潛意識直覺與人際之間的真實連結。",
    sampleId: "cups-1",
  },
  {
    title: "寶劍（風）· 14 張",
    tag: "思辨、真相與決斷",
    desc: "對應風元素，反映心智分析、溝通衝突、執念焦慮以及斬斷迷霧的清醒判斷。",
    sampleId: "swords-1",
  },
  {
    title: "錢幣（土）· 14 張",
    tag: "物質、累積與現實成果",
    desc: "對應土元素，聚焦財務根基、工作技藝、身體健康與腳踏實地的長期耕耘。",
    sampleId: "pentacles-1",
  },
];

const QUESTION_GUIDES = [
  {
    bad: "他到底會不會回來找我？",
    good: "這段關係目前真正的卡點是什麼？我接下來的互動該把重心放哪裡？",
    why: "塔羅是自我覺察鏡像，將問題拉回自己的行動與理解，解讀會比是非題清晰十倍。",
  },
  {
    bad: "我下個月會不會發財？",
    good: "接下來三個月，我在工作與財務上最值得把握的機會與盲點是什麼？",
    why: "加上明確時間範圍（1–3 個月）與具體情境，牌面象徵就能直接對焦現實策略。",
  },
];

export function AcademyView() {
  const { setActiveTab } = useTarotApp();
  const [quizSeed, setQuizSeed] = useState(1);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const quiz = useMemo(() => {
    const idx = (quizSeed * 17 + 5) % TAROT_78_DECK.length;
    const target = TAROT_78_DECK[idx];
    const distractors = [
      TAROT_78_DECK[(idx + 11) % TAROT_78_DECK.length],
      TAROT_78_DECK[(idx + 29) % TAROT_78_DECK.length],
      TAROT_78_DECK[(idx + 47) % TAROT_78_DECK.length],
    ];
    const options = [target, ...distractors].sort((a, b) =>
      a.id.localeCompare(b.id)
    );
    return { target, options };
  }, [quizSeed]);

  return (
    <div className="space-y-5">
      {/* Intro Hero — Harmonized CIS Editorial Banner (No Harsh Black Block) */}
      <section className="antique-frame rounded-2xl border-l-[3px] border-l-[var(--accent-starlight)] bg-[var(--bg-card)] p-5 sm:p-6">
        <div className="inline-flex items-center gap-1.5 text-[11.5px] tracking-[0.18em] uppercase font-display-latin text-[var(--accent-starlight)]">
          <GraduationCap className="w-4 h-4" />
          GENSHU TAROT ACADEMY
        </div>
        <h2 className="mt-1.5 text-[20px] sm:text-[22px] font-serif-editorial font-semibold text-[var(--text-main)]">
          新手 3 分鐘導覽：看懂 1909 偉特塔羅的象徵語言
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)] max-w-3xl">
          塔羅並非宿命預言，而是透過 78 張高密度原型圖像，映照你當下的內在盲點、外在局勢與可行路徑。本系統完整遵循 1909 年 Rider-Waite-Smith 原典構圖，每張牌的服飾色彩、人物視角與細微物件皆承載特定心理與現實線索。
        </p>
      </section>

      {/* 78-Card Architecture */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
            <Flame className="w-4 h-4 text-[var(--accent-gold)]" />
            一、78 張牌五大結構（22 大牌 × 四元素 56 小牌）
          </h3>
          <button
            type="button"
            onClick={() => setActiveTab("atlas")}
            className="text-[12px] font-medium text-[var(--accent-starlight)] hover:underline inline-flex items-center gap-1"
          >
            去牌典看全部
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DECK_PILLARS.map((p) => (
            <div
              key={p.title}
              className="surface-card rounded-xl p-3.5 flex gap-3 items-start"
            >
              <img
                src={getTarotArtworkPath(p.sampleId)}
                alt={p.title}
                className="w-14 aspect-[2/3] rounded-lg object-cover border border-[var(--border-strong)] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-[var(--text-main)]">
                  {p.title}
                </div>
                <div className="text-[11px] font-medium text-[var(--accent-starlight)] mt-0.5">
                  {p.tag}
                </div>
                <p className="text-[12px] leading-relaxed text-[var(--text-secondary)] mt-1.5">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Questioning Principles & Interactive Practice */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[var(--accent-gold)]" />
            二、如何問出真正準確的好問題
          </h3>
          {QUESTION_GUIDES.map((g, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[var(--bg-reading-well)] p-3 border border-[var(--border-subtle)] space-y-1.5"
            >
              <p className="text-[12px] text-[var(--text-muted)] line-through">
                較模糊：{g.bad}
              </p>
              <p className="text-[12.5px] font-medium text-[var(--text-main)]">
                建議改問：{g.good}
              </p>
              <p className="text-[11.5px] text-[var(--text-secondary)]">{g.why}</p>
            </div>
          ))}
        </div>

        {/* Interactive Card Recognition Practice */}
        <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-starlight)]" />
              三、看圖認牌小練習
            </h3>
            <button
              type="button"
              onClick={() => {
                setSelectedChoice(null);
                setQuizSeed((s) => s + 1);
              }}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-starlight)] hover:underline"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              換下一題
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
            <img
              src={getTarotArtworkPath(quiz.target.id)}
              alt="認牌題目"
              className="w-28 aspect-[2/3] rounded-xl object-cover border border-[var(--border-strong)] shrink-0"
            />
            <div className="flex-1 w-full space-y-2">
              <p className="text-[12.5px] text-[var(--text-secondary)]">
                這張牌對應哪一個原型與關鍵字？
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {quiz.options.map((opt) => {
                  const chosen = selectedChoice === opt.id;
                  const isRight = opt.id === quiz.target.id;
                  let cls =
                    "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                  if (selectedChoice) {
                    if (isRight) {
                      cls =
                        "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                    } else if (chosen) {
                      cls =
                        "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedChoice(opt.id)}
                      className={`text-left px-3 py-2 rounded-lg border text-[12.5px] transition-colors ${cls}`}
                    >
                      <span className="font-semibold">{opt.name}</span>
                      <span className="ml-2 text-[11.5px] text-[var(--text-muted)]">
                        {opt.element} · {opt.uprightKeywords.slice(0, 2).join("、")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedChoice && (
                <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-2.5 text-[12px] text-[var(--text-secondary)] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-0.5" />
                  <span>
                    正解：
                    <strong className="text-[var(--text-main)]">
                      {quiz.target.name}（{quiz.target.nameEn}）
                    </strong>{" "}
                    — {quiz.target.uprightMeaning}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA to Divination */}
      <div className="surface-elevated rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
          <BookOpen className="w-4 h-4 text-[var(--accent-starlight)]" />
          讀完基礎導覽了嗎？現在就帶著一個真實問題到牌桌試抽一次。
        </div>
        <button
          type="button"
          onClick={() => setActiveTab("divination")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12.5px] font-medium bg-[#284664] text-[#f7f3eb] border border-[#c9a66b]/40 hover:bg-[#1f3750] transition-colors"
        >
          前往占卜牌桌
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
