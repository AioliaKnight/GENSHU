"use client";

import React, { useMemo } from "react";
import { Activity, GitCompareArrows, Orbit, Zap } from "lucide-react";
import type { BirthInput, HumanDesignResult } from "@/lib/types";
import {
  calculateAshtakootaGunaMilan,
  computeSiderealMoonLongitude,
} from "@/lib/engines/vedicYogaAndCompatEngine";
import {
  calculateHumanDesign,
  calculateHumanDesignConnection,
} from "@/lib/engines/humanDesignEngine";
import { resolveSolarBirthInput } from "@/lib/engines/birthInputResolver";

export function VedicAndHdCompatSection({
  primaryInput,
  primaryHd,
  partnerDate,
  partnerTime,
  partnerGender,
  partnerUnknownTime = false,
  swapped = false,
}: {
  primaryInput: BirthInput;
  primaryHd: HumanDesignResult;
  partnerDate: string;
  partnerTime: string;
  partnerGender: "male" | "female";
  partnerUnknownTime?: boolean;
  swapped?: boolean;
}) {
  const resolvedPrimary = useMemo(
    () => resolveSolarBirthInput(primaryInput).resolved,
    [primaryInput]
  );

  const partnerInput = useMemo<BirthInput>(
    () => ({
      ...resolvedPrimary,
      calendarType: "solar",
      isLeapMonth: false,
      date: partnerDate,
      time: partnerUnknownTime ? "12:00" : partnerTime || "12:00",
      unknownTime: partnerUnknownTime,
      gender: partnerGender,
    }),
    [resolvedPrimary, partnerDate, partnerTime, partnerGender, partnerUnknownTime]
  );

  const inputA = swapped ? partnerInput : resolvedPrimary;
  const inputB = swapped ? resolvedPrimary : partnerInput;

  const ashtakoota = useMemo(() => {
    const tzA = inputA.timezoneOffset ?? 8;
    const tzB = inputB.timezoneOffset ?? 8;
    const lonA = computeSiderealMoonLongitude(
      inputA.date,
      inputA.unknownTime ? "12:00" : inputA.time || "12:00",
      tzA,
      { longitude: inputA.longitude, latitude: inputA.latitude }
    );
    const lonB = computeSiderealMoonLongitude(
      inputB.date,
      inputB.unknownTime ? "12:00" : inputB.time || "12:00",
      tzB,
      { longitude: inputB.longitude, latitude: inputB.latitude }
    );
    return calculateAshtakootaGunaMilan(lonA, lonB);
  }, [inputA, inputB]);

  const hdConnection = useMemo(() => {
    const partnerHd = calculateHumanDesign(partnerInput);
    return swapped
      ? calculateHumanDesignConnection(partnerHd, primaryHd)
      : calculateHumanDesignConnection(primaryHd, partnerHd);
  }, [partnerInput, primaryHd, swapped]);

  const tierPill =
    ashtakoota.tier === "天作之合"
      ? "pill-jade"
      : ashtakoota.tier === "良緣相契"
      ? "pill-gold"
      : ashtakoota.tier === "磨合共進"
      ? "pill-indigo"
      : "pill-cinnabar";

  const dynamicBadge = (dyn: string) => {
    if (dyn === "電磁吸引") return "pill-cinnabar";
    if (dyn === "陪伴共鳴") return "pill-jade";
    if (dyn === "妥協張力") return "pill-gold";
    return "pill-indigo";
  };

  return (
    <div className="space-y-5">
      {/* 1. Vedic 36-Point Ashtakoota Guna Milan */}
      <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Orbit className="w-4 h-4 tone-indigo" />
              <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                印度吠陀 36 分八重星宿合盤（Ashtakoota Guna Milan）
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold ${tierPill}`}>
                {ashtakoota.totalScore} / 36 分・{ashtakoota.tier}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{ashtakoota.summary}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ashtakoota.kootas.map((k) => {
            const pct = Math.round((k.score / k.maxScore) * 100);
            return (
              <div
                key={k.key}
                className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-[var(--text-main)]">
                    {k.nameZh}
                    <span className="text-xs text-[var(--text-muted)] ml-1">{k.sanskrit}</span>
                  </span>
                  <span className="font-mono font-bold tone-gold">
                    {k.score}/{k.maxScore}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      pct >= 70
                        ? "bg-[var(--accent-jade)]"
                        : pct >= 40
                        ? "bg-[var(--accent-gold)]"
                        : "bg-[var(--accent-cinnabar)]"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">{k.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Human Design Connection Chart (雙人合圖動力) */}
      <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <GitCompareArrows className="w-4 h-4 tone-cinnabar" />
              <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                人類圖雙人合圖動力（Connection Chart）
              </h3>
              <span className="px-2.5 py-0.5 rounded-full pill-gold text-[length:var(--type-meta)] font-semibold">
                能量中心組合：{hdConnection.definitionFormula}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{hdConnection.summaryVerdict}（{hdConnection.formulaExplain}）</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {(
            [
              ["電磁吸引", "各自帶一半閘門接通，產生強烈火花與互補張力", "pill-cinnabar"],
              ["陪伴共鳴", "雙方原本就擁有同條通道，天生步調與三觀默契", "pill-jade"],
              ["妥協張力", "一方整條通道接通、另一方僅有一端，需互相尊重節奏", "pill-gold"],
              ["主導引領", "一方完整擁有而另一方空白，自然形成單向帶領", "pill-indigo"],
            ] as const
          ).map(([dyn, desc, cls]) => {
            const count = hdConnection.counts[dyn] ?? 0;
            return (
              <div
                key={dyn}
                className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${cls}`}>{dyn}</span>
                  <span className="font-mono font-bold text-sm text-[var(--text-main)]">
                    {count} 條
                  </span>
                </div>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">{desc}</p>
              </div>
            );
          })}
        </div>

        {hdConnection.channels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {hdConnection.channels.map((ch) => (
              <div
                key={`${ch.channel.id}-${ch.dynamic}`}
                className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 tone-gold shrink-0" />
                    {ch.channel.name}
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">({ch.channel.id})</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${dynamicBadge(
                      ch.dynamic
                    )}`}
                  >
                    {ch.dynamic}
                  </span>
                </div>
                <p className="text-[length:var(--type-meta)] text-[var(--text-main)]/85">{ch.ownerNote}</p>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{ch.plainAdvice}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex items-center gap-2">
            <Activity className="w-4 h-4 tone-indigo shrink-0" />
            雙方閘門未接通固定合圖通道，保留高度自由流動的開放空間。
          </div>
        )}
      </section>
    </div>
  );
}
