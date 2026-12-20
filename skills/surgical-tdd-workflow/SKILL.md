---
name: surgical-tdd-workflow
description: >-
  GENSHU · 玄樞 Surgical Diff, Simplicity-First & Phase-Gated TDD Engineering Workflow Skill (v1.0.0).
  Synthesizes multica-ai/andrej-karpathy-skills (karpathy-guidelines) and mattpocock/skills
  (grill-me -> to-spec -> phase-gated tdd -> implement) for deterministic, low-churn delivery.
  Use when planning multi-file features, refactoring engines/components, or enforcing minimal high-signal diffs.
metadata:
  version: "1.0.0"
---

# GENSHU Surgical Diff & Phase-Gated TDD Workflow Skill (v1.0.0)

> Adapted from `multica-ai/andrej-karpathy-skills` (defensive engineering guardrails) and `mattpocock/skills` (offensive phase-gated workflow) for `GENSHU · 玄樞`.

---

## 1. Four Defensive Guardrails (Karpathy Discipline)

1. **Think Before Coding**: Surface ambiguities, competing interpretations, and trade-offs up front instead of silently guessing.
2. **Simplicity First**: Write the minimum clean code that solves the exact task. Zero speculative abstractions, zero unrequested config layers, zero single-use wrapper helpers.
3. **Surgical Changes**: Touch only files and lines strictly required by the task. Match existing local conventions; do not reformat or refactor unrelated adjacent code; always remove orphaned imports created by your own edit.
4. **Goal-Driven Verification**: Translate every task into concrete verifiable checks (e.g., failing test -> passing test, `npm run kb:audit`, `npm run typecheck`, `npm run verify`).

---

## 2. Phase-Gated Delivery Pipeline (Pocock Workflow)

For multi-file features or engine upgrades (skip full ceremony for tiny copy fixes):

1. **Clarify (`grill-me`)**: Resolve ambiguous edge cases and invariants before writing code.
2. **Spec (`to-spec`)**: State a crisp 3–5 bullet implementation plan with exact file paths and verification criteria.
3. **Red-Green Minimal TDD (`tdd`)**: For engine or contract changes, add a failing assertion in `scripts/tests/01–05` first, implement the minimal fix to turn it green, then verify zero regressions.
4. **Deterministic Gates Over Hope (Skills + Scripts Separation)**: Skills guide *how* to work (probabilistic); zero-exception invariants (Zero-Emoji Test #62, Clean DAG Test #66, CIS Tokens Test #35, Tablist Visibility Test #70) must always be enforced deterministically by `npm run verify` and CI.
