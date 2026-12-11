# SentenceBuilder

Scrambled word tiles in a bank; the child clicks them, in order, into an answer row and checks the sentence.

**Source:** `src/components/exercises/SentenceBuilder.tsx`.

## Props
`item: ExerciseItem` (`tiles`, `correctOrder`, `promptDe?`), `onComplete(correct, givenAnswer?)`.

## Anatomy
- Hint card (only when `promptDe` exists): "Hint:" in 14px semibold uppercase `tracking-widest` `slate-500`, the German in italic `slate-400`. The English prompt is never shown: it would give the order away.
- Answer row: min 64px, `radius-xl`, 2px `amber-700` border on `anthracite`; turns `green-600`/`green-950` or `red-700`/`red-950` after the check. Empty text: "Click words below to build your sentence…" in italic `slate-500`.
- Placed tile: `amber-600` border, `amber-900` fill, `amber-200` text; hover `amber-400` / `amber-800`. Click sends it back to its own slot.
- Bank (`eq-bank`): `well` fill, `slate-700` border, `radius-xl`. Bank tile: `slate-600` border on `anthracite`, `slate-300`; hover `cyan-500` / `cyan-950` / `white`. A picked tile leaves a dashed `slate-700` placeholder with its word in `slate-700`, so tiles never reflow.
- Tiles: `radius-lg`, padding 6px × `space-3`, 14px semibold, `space-2` apart, press scale 0.95.
- Submit: full-width `eq-btn--story` "Check sentence", live as soon as one tile is placed (the bank may hold spare tiles).
