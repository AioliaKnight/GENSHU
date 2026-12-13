"use client";

import React, { useEffect, useRef, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { toast } from "sonner";
import { Crown, MessageSquareText, Send, Sparkles, Trash2 } from "lucide-react";

interface ChatTurn {
  id: string;
  role: "user" | "master";
  text: string;
  topicLabel?: string;
  verdictHeadline?: string;
  evidences?: string[];
  actionStep?: string;
}

const QUICK_QUESTIONS = [
  "今年適合換工作、轉型或創業嗎？",
  "今年財運與投資風控該怎麼抓節奏？",
  "從本命靈魂牌與流年塔羅看，我此刻的榮格心理原型與盲點？",
  "我的感情正緣與伴侶合拍關鍵是什麼？",
  "今年哪幾個月最適合衝刺？哪幾個月要防守？",
  "我這輩子的黃金十年大運落在哪個階段？",
  "今年風水財位、文昌位與本命盧恩要怎麼運用？",
];

const FREE_QUOTA = 3;

const WELCOME_TURN: ChatTurn = {
  id: "welcome",
  role: "master",
  topicLabel: "十脈全卷聯動問事",
  verdictHeadline: "歡迎來到天機問事閣",
  text: "我已載入你的東西十脈完整命盤數據（八字六十日柱、紫微十二宮、NASA 星盤、人類圖 64 閘門、玄空飛星羅盤、北歐本命盧恩、塔羅榮格原型與未來 12 個月流月）。直接點選下方常見問題，或輸入你最關心的事業、財運、感情與抉擇題目（對話將自動歸檔至本機資料庫）。",
};

interface StoredConsultData {
  profileKey: string;
  usedCount: number;
  turns: ChatTurn[];
  updatedAt?: string;
}

export function MasterConsultantModal({
  open,
  onClose,
  analysis,
  userName,
  tier,
  onUpgradeClick,
}: {
  open: boolean;
  onClose: () => void;
  analysis: UnifiedAnalysisResponse | null;
  userName: string;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const consultAbortRef = useRef<AbortController | null>(null);
  useEffect(() => { if (!open) consultAbortRef.current?.abort(); }, [open]);
  useEffect(() => () => consultAbortRef.current?.abort(), []);
  const [usedCount, setUsedCount] = useState(0);
  const [turns, setTurns] = useState<ChatTurn[]>([WELCOME_TURN]);

  const profileKey = `${userName}-${analysis?.bazi.solarText || ""}`;

  useEffect(() => {
    const saved = readStorage<StoredConsultData | null>(STORAGE_KEYS.CONSULT_HISTORY, null);
    if (saved) {
      setUsedCount(typeof saved.usedCount === "number" ? saved.usedCount : 0);
      if (saved.profileKey === profileKey && Array.isArray(saved.turns) && saved.turns.length > 0) {
        setTurns(saved.turns);
      } else {
        setTurns([WELCOME_TURN]);
      }
    }
  }, [profileKey]);

  const handleResetChat = () => {
    setTurns([WELCOME_TURN]);
    writeStorage<StoredConsultData>(STORAGE_KEYS.CONSULT_HISTORY, {
      profileKey,
      usedCount,
      turns: [WELCOME_TURN],
      updatedAt: new Date().toISOString(),
    });
    toast.info("已清空本次問事對話紀錄");
  };

  if (!open) return null;

  const isPaid = tier === "pro" || tier === "master";
  const remaining = Math.max(0, FREE_QUOTA - usedCount);

  const askQuestion = async (q: string) => {
    const clean = q.trim();
    if (!clean || !analysis || loading) return;

    if (!isPaid && usedCount >= FREE_QUOTA) {
      onUpgradeClick();
      return;
    }

    const userMsg: ChatTurn = { id: `u-${Date.now()}`, role: "user", text: clean };
    setTurns((prev) => [...prev, userMsg]);
    setInput("");
    consultAbortRef.current?.abort();
    const controller = new AbortController();
    consultAbortRef.current = controller;
    setLoading(true);

    try {
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ question: clean, userName, analysis }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "問事失敗");

      const nextUsed = usedCount + 1;
      setUsedCount(nextUsed);
      setTurns((prev) => {
        const masterReply: ChatTurn = {
          id: `m-${Date.now()}`,
          role: "master",
          topicLabel: data.topicLabel,
          verdictHeadline: data.verdictHeadline,
          text: data.answer,
          evidences: data.evidences,
          actionStep: data.actionStep,
        };
        const nextTurns: ChatTurn[] = [...prev, masterReply].slice(-20);
        writeStorage<StoredConsultData>(STORAGE_KEYS.CONSULT_HISTORY, {
          profileKey,
          usedCount: nextUsed,
          turns: nextTurns,
          updatedAt: new Date().toISOString(),
        });
        return nextTurns;
      });
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      setTurns((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "master",
          text: e instanceof Error ? e.message : "推演連線異常，請稍後再試。",
        },
      ]);
    } finally {
      if (consultAbortRef.current === controller) setLoading(false);
    }
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="天機問事顧問 · 一對一命盤解析"
      description={`已鎖定命造：${userName}（${analysis?.bazi.pillars[2].ganZhi || ""}日柱 · ${analysis?.ziwei.patternBadges[0] || "十脈聯動"}）`}
      icon={<MessageSquareText className="w-4 h-4" />}
      maxWidthClass="sm:max-w-2xl"
      contentClassName="h-[88dvh] sm:h-[82dvh]"
      bodyClassName="flex-1 flex flex-col overflow-hidden !pb-0"
    >
      {/* Quota & History Strip */}
      <div className="px-4 sm:px-5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/65 flex items-center justify-between gap-2 shrink-0">
        <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-gold font-semibold">
          {isPaid ? "會員無限提問" : `免費剩餘 ${remaining} 次`}
        </span>
        {turns.length > 1 && (
          <button
            type="button"
            onClick={handleResetChat}
            className="text-[11px] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/50 cursor-pointer text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] inline-flex items-center gap-1 font-semibold transition-colors"
            title="清空對話紀錄"
            aria-label="清空對話紀錄"
          >
            <Trash2 className="w-3 h-3" />
            <span>清空對話</span>
          </button>
        )}
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4">
          {turns.map((t) => (
            <div
              key={t.id}
              className={`flex ${t.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {t.role === "user" ? (
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 btn-imperial text-xs sm:text-sm leading-relaxed">
                  {t.text}
                </div>
              ) : (
                <div className="max-w-[95%] surface-elevated rounded-xl rounded-tl-sm p-4 space-y-2.5 border border-[var(--border-subtle)]">
                  {t.topicLabel && (
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-cinnabar font-bold">
                        {t.topicLabel}
                      </span>
                      {t.verdictHeadline && (
                        <span className="text-xs font-serif-editorial font-bold text-[var(--text-main)]">
                          {t.verdictHeadline}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs sm:text-[13.5px] leading-[1.8] whitespace-pre-line text-[var(--text-main)]/95">
                    {t.text}
                  </p>
                  {t.evidences && t.evidences.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {t.evidences.map((ev) => (
                        <span key={ev} className="text-[10.5px] px-2 py-0.5 rounded-md pill-gold">
                          {ev}
                        </span>
                      ))}
                    </div>
                  )}
                  {t.actionStep && (
                    <div className="text-xs px-3 py-2 rounded-lg pill-jade leading-relaxed font-medium">
                      <strong>▸ 實戰行動建議：</strong>
                      {t.actionStep}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] px-2">
              <Sparkles className="w-3.5 h-3.5 tone-gold animate-pulse" />
              正在交叉比對十脈命盤與流月數據...
            </div>
          )}
        </div>

        {/* Quick Question Chips */}
        <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => askQuestion(q)}
              className="text-[11px] px-3 py-1.5 rounded-full surface-elevated hover:border-[var(--border-strong)] shrink-0 cursor-pointer font-medium"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(input);
          }}
          className="p-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[var(--border-subtle)] flex items-center gap-2 shrink-0"
        >
          {!isPaid && remaining === 0 ? (
            <button
              type="button"
              onClick={onUpgradeClick}
              className="w-full py-2.5 px-4 rounded-xl btn-imperial text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Crown className="w-4 h-4" />
              免費 3 次額度已用完，升級 Pro 解鎖無限一對一命盤問事
            </button>
          ) : (
            <>
              <div className="relative flex-1">
                <MessageSquareText className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="輸入你想問的事業、財運、感情或抉擇問題..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl mingli-field text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2.5 rounded-xl btn-imperial text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                提問
              </button>
            </>
          )}
        </form>
    </AppDialog>
  );
}
