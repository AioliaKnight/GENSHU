---
name: cross-tradition-dialectics
description: Cross-tradition East-West comparative reasoning, intra-camp coherence auditing, net-benefit vs. risk-cost framing, and divergence arbitration for GENSHU · 玄樞 (mingli-studio). Use whenever upgrading crossVerificationEngine.ts, CrossVerificationPanel.tsx, or multi-system synthesis explanations.
---

# GENSHU · 玄樞 — Cross-Tradition Dialectics & Verification Skill

This skill codifies the engineering and editorial methodology for comparing Eastern metaphysics (BaZi, Zi Wei Dou Shu, Nameology, Qimen Dunjia, Xuan Kong / BaZhai Feng Shui) against Western and Indo-Esoteric systems (Tropical Natal Chart, Hellenistic Annual Profections, Human Design, Natal Tarot, Vedic 27 Nakshatra & Vimshottari Dasha, Pythagorean Numerology & Elder Futhark Runes).

Distilled from verified 2026 open-source practices (`TheCrazyAnt/bazi-ziwei`, `Unforced-Dev/open-human-design`, `singkitlee/vedic-astro-pyjhora-skill`, `astroahava/astro-sweph`, `master12coder/daiv-ai`, `OTH-RCODE-SPACE/origincalcu`).

## 1. Five Core Algorithmic Laws

1. **Structure First, Timing Second (先定結構，後論應期)**
   - Never collapse natal structure (格局 / 本命星盤 / 人類圖類型) and annual triggers (流年大運 / 歲運小限 / 流年飛星) into an unexplained average.
   - Always separate **external timing & structural opportunity** (primarily captured by Eastern Qi-cycle systems) from **internal psychological drive & energy mechanics** (primarily captured by Western/Human Design/Vedic inner-mind systems).

2. **Surface Intra-Camp Coherence Before Inter-Camp Comparison (先看陣營內聚度，再看東西同頻)**
   - Compute weighted standard deviation inside the Eastern camp (`eastCoherence`, 0–100) and inside the Western camp (`westCoherence`, 0–100) separately.
   - When Eastern systems disagree among themselves (e.g., strong BaZi luck pillar vs. pressured Zi Wei palace), state that internal split explicitly instead of hiding it behind a single camp mean.

3. **Net-Benefit Over Zero-Risk (看淨收益，不看零風險)**
   - Every year and every life arena contains both opportunity and friction (刑沖破害 / hard aspects / Sade Sati / retrograde windows).
   - Every dimension verdict MUST pair **Net-Benefit Upside (`netBenefitUpside`)** with **Risk Cost & Brake Line (`netBenefitCost`)** anchored to the lowest-scoring dissenting system (`bottomVote`).

4. **Explain Divergence Epistemically (分歧要說出來，並講清原因)**
   - When `eastAvg - westAvg` produces `東強西緩`, explain: external stage and timing tailwinds are open, while internal readiness or energy pacing needs calibration.
   - When `westAvg - eastAvg` produces `西強東緩`, explain: internal motivation, talent, and self-awareness are ready, while external timing rewards quiet compounding before bold expansion.
   - When `東西分歧` (`|eastAvg - westAvg| >= 18`), present a structured synthesis protocol combining both camps' highest-precision levers.

5. **1:1 UI Legend & Engine Threshold Parity (量表門檻零漂移)**
   - Any polarity threshold defined in `crossVerificationEngine.ts` (`score >= 68` → 利好, `score <= 52` → 警示, `53–67` → 中性) MUST match the UI legends in `CrossVerificationPanel.tsx` verbatim.

## 2. Editorial & Privacy Guardrails

- **Zero Pictorial Emojis** in `src/` (use Lucide icons or clean typographic numerals `壹`–`陸`).
- **Honest Without Fear-Mongering**: Traditional `吉凶`/`大凶` vocabulary may be stated plainly when paired with objective context and actionable framing; never emit intimidating fatalistic threats (`必然破產`, `注定離婚`, `必死無疑`, `無解絕路`).
- **Zero OSS/Dev Leak in User-Facing UI**: Never mention GitHub repository names, npm packages, or internal file paths in user-visible text.
- **Zero Horizontal Scroll Menus**: Dimension switchers and desk tab bars on mobile must use responsive grids (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`) or `flex-wrap`.
