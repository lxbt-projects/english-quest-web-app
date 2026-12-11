# FillTheGap

A sentence with an inline blank on a story card; the child types the missing word.

**Source:** `src/components/exercises/FillTheGap.tsx`.

## Props
`item: ExerciseItem` (its `prompt` holds `____` where the blank goes), `onComplete(correct, givenAnswer?)`.

## Anatomy
- Prompt card: `cyan-800` border, padding `space-8`. Sentence at 20px `leading-relaxed`, `white`; German paired below in `german` when `promptDe` exists.
- Blank: at least 80px wide, 2px bottom border, `radius-sm`, bold. Idle: `amber-500` underline, `amber-400` text, the placeholder `____` at 40% opacity. After answering it shows what the child typed: `green-500` / `green-400` when right, `red-500` / `red-400` when wrong.
- Input: `eq-input--gap`, whose focus ring is `amber-500` (not cyan). Placeholder "Type the missing word…".
- Submit: full-width `eq-btn--story` "Check".

## Rule
The blank's colour must follow the state: amber idle, green correct, red wrong (`AGENTS.md`). Never hard-code the amber.
