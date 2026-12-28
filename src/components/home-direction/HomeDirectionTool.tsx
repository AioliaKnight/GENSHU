"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  calculateMingGua,
  houseMatchesPerson,
  type MingGuaGender,
  type TrigramHouse,
} from "@/lib/engines/xuankongAndBazhaiEngine";

const SITTING_OPTIONS: { key: TrigramHouse; label: string }[] = [
  { key: "坎", label: "坐北朝南" },
  { key: "離", label: "坐南朝北" },
  { key: "震", label: "坐東朝西" },
  { key: "巽", label: "坐東南朝西北" },
  { key: "乾", label: "坐西北朝東南" },
  { key: "坤", label: "坐西南朝東北" },
  { key: "艮", label: "坐東北朝西南" },
  { key: "兌", label: "坐西朝東" },
];

export function HomeDirectionTool() {
  const currentYear = new Date().getFullYear();
  const [yearText, setYearText] = useState("");
  const [gender, setGender] = useState<MingGuaGender>("female");
  const [beforeLiChun, setBeforeLiChun] = useState(false);
  const [sitting, setSitting] = useState<TrigramHouse | "">("");

  const year = Number(yearText);
  const valid = Number.isInteger(year) && year >= 1920 && year <= currentYear;
  const result = useMemo(
    () => (valid ? calculateMingGua(beforeLiChun ? year - 1 : year, gender) : null),
    [valid, year, beforeLiChun, gender]
  );
  const matches = result && sitting ? houseMatchesPerson(sitting, result.group) : null;

  return (
    <div className="space-y-5">
      <section aria-label="輸入出生年" className="surface-card rounded-lg border border-[var(--border-subtle)] p-5 sm:p-6 space-y-4">
        <h2 className="font-serif-editorial text-[19px] font-medium text-[var(--text-main)]">
          先告訴我你哪一年出生
        </h2>
        <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
          只要出生年，不用生日、不用註冊，資料不離開這台裝置。租屋、搬家、換床位書桌之前，先看自己適合朝哪邊。
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex items-center gap-2 text-[14px] text-[var(--text-muted)]">
            出生年
            <input
              inputMode="numeric"
              placeholder="例如 1995"
              value={yearText}
              onChange={(e) => setYearText(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
              className="mingli-field min-h-[44px] w-32 rounded-lg px-3 text-base font-medium"
              aria-label="出生年"
            />
          </label>
          <div className="inline-flex rounded-lg p-1 surface-elevated border border-[var(--border-subtle)] gap-1" role="group" aria-label="傳統算法分男女">
            {([
              { key: "female", label: "女命算法" },
              { key: "male", label: "男命算法" },
            ] as const).map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setGender(g.key)}
                aria-pressed={gender === g.key}
                className={`min-h-[40px] px-3.5 rounded-lg text-[14px] font-medium cursor-pointer touch-manipulation ${
                  gender === g.key ? "pill-gold" : "text-[var(--text-muted)]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2.5 text-[13.5px] text-[var(--text-muted)] cursor-pointer min-h-[40px]">
          <input
            type="checkbox"
            checked={beforeLiChun}
            onChange={(e) => setBeforeLiChun(e.target.checked)}
            className="h-5 w-5 accent-[var(--accent-brand)]"
          />
          我在立春（約 2 月 4 日）之前出生——傳統算法用前一年
        </label>
        {yearText.length === 4 && !valid && (
          <p className="text-[13.5px] text-[var(--accent-cinnabar)]">年份看起來不太對，請確認是 1920 到 {currentYear} 之間。</p>
        )}
      </section>

      {result && (
        <>
          <section aria-label="你的四個好方位" className="surface-card rounded-lg border border-[var(--border-subtle)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1.5">
              <span className="inline-flex px-2.5 py-0.5 rounded-full pill-jade text-[length:var(--type-meta)] font-medium">
                {result.group} · 免費速覽
              </span>
              <h2 className="font-serif-editorial text-[22px] font-medium text-[var(--text-main)]">
                你適合朝這四個方向待著
              </h2>
              <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
                不用全做到。先挑你每天待最久的那個位置——床或書桌，朝對一個就好。
              </p>
            </div>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {result.favorable.map((f) => (
                <li key={f.direction} className="flex gap-4 py-3.5">
                  <span className="font-serif-editorial text-[20px] font-medium tone-jade shrink-0 w-16">{f.direction}</span>
                  <span>
                    <span className="block text-[15px] font-medium text-[var(--text-main)]">{f.plainLabel}</span>
                    <span className="block text-[13.5px] leading-relaxed text-[var(--text-muted)]">{f.plainAdvice}</span>
                  </span>
                </li>
              ))}
            </ul>
            <details className="pt-1">
              <summary className="min-h-[40px] flex items-center cursor-pointer text-[14px] font-medium text-[var(--text-muted)]">
                另外四個方向呢？
              </summary>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {result.quiet.map((f) => (
                  <li key={f.direction} className="flex gap-4 py-3">
                    <span className="font-serif-editorial text-[17px] font-medium text-[var(--text-muted)] shrink-0 w-16">{f.direction}</span>
                    <span className="text-[13.5px] leading-relaxed text-[var(--text-muted)]">{f.plainAdvice}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] leading-relaxed text-[var(--text-muted)] pt-2">
                方向沒有好壞到需要害怕。房子已經住了、家具搬不動，都沒關係——這只是擺設參考，不是判決。
              </p>
            </details>
          </section>

          <section aria-label="這間房跟你合不合" className="surface-card rounded-lg border border-[var(--border-subtle)] p-5 sm:p-6 space-y-4">
            <h2 className="font-serif-editorial text-[19px] font-medium text-[var(--text-main)]">
              看房時，再對一下房子的坐向
            </h2>
            <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
              站在大門往外看，你面對的方向就是「朝向」；背後那面就是「坐」。手機指南針就能測。
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SITTING_OPTIONS.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setSitting(o.key)}
                  aria-pressed={sitting === o.key}
                  className={`min-h-[44px] px-2 rounded-lg text-[13.5px] font-medium cursor-pointer touch-manipulation border ${
                    sitting === o.key
                      ? "pill-gold border-transparent"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            {matches !== null && (
              <p className="text-[15px] leading-relaxed text-[var(--text-main)]">
                {matches
                  ? "這間房的坐向跟你的方向組合同邊，傳統說法叫相合。格局、採光、租金都過關的話，可以安心列入候選。"
                  : "這間房的坐向跟你不同邊。先別急著淘汰——把床和書桌朝你上面四個方向擺，多數人這樣就夠了；真的在意，再多看一間比較。"}
              </p>
            )}
          </section>

          <section aria-label="完整宅盤報告" className="rounded-lg border border-dashed border-[var(--border-subtle)] p-5 sm:p-6 space-y-2.5">
            <h2 className="font-serif-editorial text-[17px] font-medium text-[var(--text-main)]">
              想要整間房的完整報告？
            </h2>
            <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
              完整宅盤（每間房怎麼配、流年方位變化）規劃中，付費功能還沒接上，所以現在不收錢、也不假裝能買。免費速覽先用著，夠你看房做決定了。
            </p>
            <Link href="/tools" className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)]">
              想看進階羅盤與飛星盤 → 工具工坊
            </Link>
          </section>
        </>
      )}
    </div>
  );
}
