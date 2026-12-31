---
name: metaphysics-algorithms
description: >-
  GENSHU · 玄樞 Deterministic Metaphysics Algorithm Engineering & Safe Evolution Skill (v1.0.0).
  Provides exact domain invariants, anti-inflation calibration rules, TDD modification workflow, and
  cross-system architecture maps so AI agents can safely understand, audit, and upgrade any calculation
  engine in src/lib/engines/ without introducing regressions, boilerplate, or classical rule conflicts.
metadata:
  version: "1.0.0"
---

# GENSHU Metaphysics Algorithm Engineering Skill (v1.0.0)

> Companion specification: [`docs/ALGORITHM_SPEC_ATLAS.md`](../../docs/ALGORITHM_SPEC_ATLAS.md) and [`docs/AI_DEVELOPER_GUIDE.md`](../../docs/AI_DEVELOPER_GUIDE.md).

---

## 1. Non-Negotiable Algorithm Laws (Read Before Editing Any Engine)

1. **100% Pure & Deterministic**:
   - Every module in `src/lib/engines/` MUST be pure TypeScript with **zero** `fetch()`, **zero** DOM/React/Next.js imports, and **zero** non-deterministic `Math.random()` inside birth-chart synthesis (only explicit user divination casts with optional seed may use CSPRNG).
   - Identical `BirthInput` MUST return byte-for-byte identical structured JSON.
2. **Strict Unidirectional Layering (Test #66)**:
   - `src/lib/data/*` → `src/lib/types/*` → `src/lib/utils/*` → `src/lib/engines/*` → `src/app/api/*` & `src/components/*`.
   - Avoid circular imports between sibling engines (`multiSystemEngine.ts` orchestrates `crossVerificationEngine.ts` and `compatibilityEngine.ts`; `baziEngine.ts` orchestrates `baziClassicsAndRules.ts` and `baziShenShaEngine.ts`).
3. **Traditional Chinese (`zh-TW`) Before Scoring**:
   - Always pass `lunar-typescript` strings (`getMonthInChinese`, `getDayYi`, `getDayJi`, `getZhiXing`, `getPengZu*`, `getXiu`, `getDayPosition*`) through `toTraditionalDaoistText()` (`src/lib/data/daoistMetaphysicsDB.ts`) **before** any regex match, keyword score, or UI output.
4. **Honest Score Calibration & Anti-Inflation (Tests #31, #82)**:
   - Never clamp outputs into a flattering narrow band (e.g., `65–88`). Use true dispersion so challenging alignments produce honest low scores (`< 58`) and strong resonance produces genuine high scores (`>= 75`), always paired with constructive, non-fatalistic guidance.
5. **Anti-Boilerplate & Anti-Template Prose (Tests #10, #16, #21, #24, #36)**:
   - Never emit double periods (`。。`) or copy-paste generic advice across charts.
   - Anchor narrative variation in concrete chart variables (Day Master, Season/TiaoHou, XiYong/JiShen, ZiWei major stars & SiHua, Sun/Moon/Asc, HD Type/Authority/Open Centers, Active Transit).
   - State favorable and challenging findings plainly (traditional `吉凶` terms are permitted), while strictly avoiding fear-mongering fatalistic threats (`必然破產`, `注定離婚`, `必死無疑`, `無解絕路`).
6. **先宣告口徑（Convention Declaration）**：
   - 任何涉及流派分歧的引擎（如閏月分割、晚子時日界、四化表、神煞起例）必須在 `src/lib/conventions.ts` 與 MCP `mingli_conventions` 明確揭露現行採用口徑與並列派別，不得隱性寫死。
7. **敘事與盤面事實一致（Deterministic Fact Consistency）**：
   - 敘事層／判詞中凡提及確定性盤面事實（宮位、主星、四化、干支、六親、世應、本卦／變卦），必須直接取自引擎結構化輸出並有回歸驗證，禁止敘事與盤面數據矛盾。
8. **典籍出處可追溯（Traceable Classical Basis）**：
   - 凡引用古典判例或口訣必須標註明確典籍出處；若屬現代歸納或無明確古籍依據，須清楚標示（不得偽造古籍出處，消費者 UI 仍維持不露開源 repo 來源）。

---

## 2. Algorithm Modification Workflow (Superpowers TDD Protocol)

When upgrading or fixing ANY metaphysics algorithm:

1. **Locate the Exact Owner & Guard Tests**:
   - Look up the system in [`docs/ALGORITHM_SPEC_ATLAS.md`](../../docs/ALGORITHM_SPEC_ATLAS.md) to find the exact engine file(s), DB file(s), and regression test numbers in `scripts/tests/01–05`.
2. **Write or Tighten the Regression Assertion First (Red → Green)**:
   - Add a targeted assertion in the matching test suite (`01-classic-engines.mjs` or `02-living-chart.mjs`) testing at least **two contrasting birth charts** (or boundary cases: LiChun boundary, leap/12th lunar month, `unknownTime: true`, high-compat vs low-compat pair).
3. **Implement Pure Logic + Backward-Compatible Exports**:
   - Keep engine functions cohesive (`< 1,200` lines/file). If an engine grows beyond ~1,200 lines, split lookup tables or distinct sub-engines into sibling modules and re-export public APIs from the entry module.
   - Update domain types in `src/lib/types/<domain>.ts` (automatically exposed via `src/lib/types.ts`).
4. **Cross-Check Classical & Localization Invariants**:
   - BaZi: `WuXing` sums to exact `100` (`normalizePctTo100`), `xiYong ∩ jiShen === ∅`, `zodiac` from LiChun `yearZhi`.
   - ZiWei: Small Limit uses 《紫微斗數全書》 SanHe opposite start by nominal age. Multi-year Triple-Ji heatmap (`ziweiStressHeatmapEngine.ts`) keeps borrowed-star decay `0.70` / `0.50` and overlap tiers `2.5` / `1.5`.
   - Tarot: 78 cards, 4-tier lineage, `>= 85%` main / `<= 15%` hidden / `<= 1` clarifier.
   - Runes: Strictly 24 Elder Futhark (15 reversible / 9 symmetrical), no blank rune.
   - Nameology: Separate 5-Grid stroke WuXing from semantic character WuXing.
   - Zero hardcoded dates (`new Date()` dynamically where live date is needed).
5. **Run Mandatory Verification Before Claiming Done**:
   ```bash
   npm run verify   # kb:audit + tarot:audit + sync:audit + design:audit + 5 engine/guard suites + tsc --noEmit
   npm run build    # Full Next.js 16 Turbopack production build
   ```
   *(If API response fields or UI consumption changed, also run `npm run test:e2e`.)*
