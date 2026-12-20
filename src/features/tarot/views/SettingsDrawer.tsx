"use client";

import React from "react";
import { useTarotApp } from "../app/TarotProvider";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";
import { TarotLogo } from "../brand/TarotLogo";
import { ExternalLink, Play, Smartphone, X } from "lucide-react";

export function SettingsDrawer() {
  const {
    mode,
    settings,
    updateSettings,
    settingsOpen,
    setSettingsOpen,
    triggerReplaySplash,
    platform,
  } = useTarotApp();

  if (!settingsOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GENSHU | TAROT 偏好設定"
      onClick={() => setSettingsOpen(false)}
      className="fixed inset-0 z-[75] bg-black/55 flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm h-full bg-[#12110F] text-stone-100 border-l border-amber-700/30 p-5 flex flex-col justify-between overflow-y-auto"
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-800">
            <TarotLogo variant="compact" size="sm" />
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              aria-label="關閉設定"
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Toggle Options */}
          <div className="space-y-3">
            <ToggleRow
              label="預設啟用逆位牌"
              desc="新手可先關閉，待熟悉 78 張正位象徵後再開啟"
              checked={settings.allowReversed}
              onChange={(v) => updateSettings({ allowReversed: v })}
            />
            <ToggleRow
              label="儀式觸覺回饋（Haptics）"
              desc="行動端／Capacitor 原生洗牌與翻牌震動提示"
              checked={settings.enableHaptics}
              onChange={(v) => updateSettings({ enableHaptics: v })}
            />
            <ToggleRow
              label="輕量儀式音效（Web Audio）"
              desc="零外部音檔負擔，純前端合成翻牌與靜心鐘聲"
              checked={settings.enableSound}
              onChange={(v) => {
                updateSettings({ enableSound: v });
                if (v) platform.playTone("chime");
              }}
            />
            <ToggleRow
              label="顯示 App 啟動動畫"
              desc="首次進入時播放渾天儀與紅寶石點亮載入動畫"
              checked={settings.enableSplash}
              onChange={(v) => updateSettings({ enableSplash: v })}
            />
          </div>

          {/* Replay Splash */}
          <button
            type="button"
            onClick={() => {
              setSettingsOpen(false);
              triggerReplaySplash();
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-amber-700/45 text-[12.5px] font-medium text-amber-200 hover:bg-amber-950/40"
          >
            <Play className="w-3.5 h-3.5" />
            預覽重播啟動載入動畫
          </button>

          {/* Standalone Route Switch */}
          {mode === "embedded" && (
            <a
              href={TAROT_APP_CONFIG.standalonePath}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-200/90 text-stone-950 text-[12.5px] font-semibold hover:bg-amber-200"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              開啟獨立全螢幕 APP（/tarot-app）
            </a>
          )}
        </div>

        {/* Runtime & Capacitor Status */}
        <div className="pt-4 mt-6 border-t border-stone-800 text-[11.5px] text-stone-400 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-stone-300 font-medium">
            <Smartphone className="w-3.5 h-3.5 text-amber-400" />
            執行環境：{platform.isNative ? `Capacitor 原生 (${platform.runtime})` : "Web / PWA（100% 離線引擎就緒）"}
          </div>
          <p className="text-[11px] text-stone-500">
            App ID：{TAROT_APP_CONFIG.appId} · 78 張 1909 偉特典藏牌面
          </p>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex items-start justify-between gap-3 rounded-xl bg-stone-900/70 border border-stone-800 p-3 cursor-pointer">
      <div>
        <div className="text-[13px] font-medium text-stone-100">{label}</div>
        <div className="text-[11.5px] text-stone-400 mt-0.5 leading-snug">{desc}</div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 accent-amber-500 shrink-0"
      />
    </label>
  );
}
