---
description: Core always-on Antigravity IDE rules for GENSHU · 玄樞 (AioliaKnight/GENSHU).
---

# GENSHU · 玄樞 — Always-On Agent Rules

以根目錄 [`AGENTS.md`](../../AGENTS.md) 為唯一規則來源。本檔不重複展開 CIS、Layer DAG 或閘門全文。

1. 開工順序：`docs/PROJECT_STATE.generated.md` → `AGENTS.md` → `docs/AGENT_ROUTING.md` → `.agent/CATALOG.md` 對應 Skill。
2. 引擎保持零 LLM、零 `Math.random()` 排盤；禁止手改 `*.generated.*` 與 `AUTO-SYNC` 區塊。
3. 依變更類型只跑一個閘門：文件 `verify:fast`／`docs:check`；引擎 `verify`；視覺路由 `gate`。
