"use client";

import React from "react";
import { Calendar, Clock } from "lucide-react";
import {
  getMaxBirthYear,
  MIN_BIRTH_YEAR,
  parseManualBirthDate,
  parseManualBirthTime,
  type SavedProfileItem,
} from "./birthProfileHelpers";

export function SavedProfileQuickEditBox({
  profile,
  isCurrent,
  quickEditName,
  quickEditDate,
  quickEditTime,
  quickEditUnknownTime,
  quickEditError,
  onNameChange,
  onDateChange,
  onTimeChange,
  onUnknownTimeChange,
  onCancel,
  onSave,
}: {
  profile: SavedProfileItem;
  isCurrent: boolean;
  quickEditName: string;
  quickEditDate: string;
  quickEditTime: string;
  quickEditUnknownTime: boolean;
  quickEditError: string | null;
  onNameChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onTimeChange: (v: string) => void;
  onUnknownTimeChange: (v: boolean) => void;
  onCancel: () => void;
  onSave: (p: SavedProfileItem, isCurrent: boolean) => void;
}) {
  const maxBirthYear = getMaxBirthYear();

  return (
    <div className="surface-elevated rounded-xl p-2.5 space-y-2 border border-[var(--accent-gold)]/55 text-[length:var(--type-meta)]">
      <div className="flex items-center justify-between">
        <span className="font-bold tone-gold">手動快改生辰</span>
        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
          {profile.calendarType === "lunar" ? "農曆" : "陽曆"}
        </span>
      </div>
      <input
        type="text"
        value={quickEditName}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="姓名或稱謂"
        className="w-full rounded-lg px-2 py-1.5 text-xs font-semibold mingli-field"
      />
      <div className="grid grid-cols-2 gap-1.5">
        <div className="relative flex items-center rounded-lg mingli-field pr-1">
          <input
            type="text"
            value={quickEditDate}
            onChange={(e) => onDateChange(e.target.value)}
            placeholder="1992-08-18 / 民81/8/18"
            aria-label="快改生日"
            className="w-full min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono focus:outline-none"
          />
          {(profile.calendarType || "solar") === "solar" && (
            <div className="relative w-6 h-6 shrink-0 flex items-center justify-center text-[var(--text-muted)] hover:tone-brand">
              <input
                type="date"
                min={`${MIN_BIRTH_YEAR}-01-01`}
                max={`${maxBirthYear}-12-31`}
                value={parseManualBirthDate(quickEditDate, "solar", maxBirthYear)?.normalized || profile.date}
                onChange={(e) => {
                  if (e.target.value) onDateChange(e.target.value);
                }}
                aria-label="日曆快選生日"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <Calendar className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
        <div className={`relative flex items-center rounded-lg mingli-field pr-1 ${quickEditUnknownTime ? "opacity-45" : ""}`}>
          <input
            type="text"
            disabled={quickEditUnknownTime}
            value={quickEditTime}
            onChange={(e) => onTimeChange(e.target.value)}
            placeholder="09:30 或 0930"
            aria-label="快改出生時間"
            className="w-full min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono focus:outline-none"
          />
          {!quickEditUnknownTime && (
            <div className="relative w-6 h-6 shrink-0 flex items-center justify-center text-[var(--text-muted)] hover:tone-brand">
              <input
                type="time"
                value={parseManualBirthTime(quickEditTime)?.normalized || profile.time || "12:00"}
                onChange={(e) => {
                  if (e.target.value) onTimeChange(e.target.value);
                }}
                aria-label="時鐘快選出生時間"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <Clock className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] cursor-pointer">
          <input
            type="checkbox"
            checked={quickEditUnknownTime}
            onChange={(e) => onUnknownTimeChange(e.target.checked)}
            className="accent-[var(--accent-gold)]"
          />
          時辰待定
        </label>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-2 py-1 rounded-lg surface-card text-xs font-semibold text-[var(--text-muted)] cursor-pointer"
          >
            取消
          </button>
          <button
            type="button"
            onClick={() => onSave(profile, isCurrent)}
            className="px-2.5 py-1 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
          >
            儲存
          </button>
        </div>
      </div>
      {quickEditError && (
        <p className="text-[length:var(--type-meta)] tone-cinnabar font-medium">{quickEditError}</p>
      )}
    </div>
  );
}
