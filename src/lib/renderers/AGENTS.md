# src/lib/renderers/AGENTS.md — Visual Renderer Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) first. This nested contract applies whenever editing `src/lib/renderers/**`. Compatibility shims under `src/lib/engines/` must not be edited; open the real renderer.

## Always
- Keep computational engines free of canvas/SVG drawing. Drawing lives here: `crystalBraceletRenderer.ts`, `shareCardRenderer.ts`, `onboardingMonographRenderer.ts`.
- Use CIS v7.5 tokens from `src/lib/palette.ts`. Preserve `GENSHU_ENSO_PATH` / `GENSHU_TAIJI_PATH`.
- Share cards support `celadon` / `parchment` / `obsidian` and optional anonymous mode.
- Filter files larger than 16 KB before loading.

## Ask First
- Changing share-card protocol fields consumed by export or download UI.

## Never
- Never import `src/components/*` or `@/app/*`.
- Never put pictorial emojis, library names, or hex swatches into consumer-facing share copy.
- Never edit the 1-line shims `src/lib/engines/crystalBraceletRenderer.ts` or `src/lib/engines/shareCardRenderer.ts`.
