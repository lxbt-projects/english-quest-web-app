# MultipleChoice

A question card and three or four full-width answer options; clicking an option answers at once, with no submit step.

**Source:** `src/components/exercises/MultipleChoice.tsx`.

## Props
`item: ExerciseItem` (`prompt`, `promptDe?`, `options`, `isBonus?`), `onComplete(correct, givenAnswer?)`.

## Anatomy
- Question card: `cyan-800` border, padding `space-6` × `space-8`. Question in `question`, `white`; German paired below in `german`. A bonus item adds the "Bonus" pill (`amber-200` on `amber-700`, uppercase, `tracking-widest`).
- Option (`eq-option`): full width, `radius-xl`, 2px border, padding `space-4` × `space-5`, 16px medium, `space-3` apart.

| State | Border / fill / text |
|---|---|
| idle | `slate-600` / `anthracite` / `slate-200` |
| hover | `cyan-500` / `cyan-950` / `white` |
| picked, right | `green-500` / `green-900` / `green-200` |
| picked, wrong | `red-600` / `red-900` / `red-200` |
| the right one, after a wrong pick | `green-600` / `green-950` / `green-300` |
| the rest | `slate-700` border, `slate-600` text, 50% opacity |

`amber-200` on `amber-700` (the Bonus pill) is 4.0:1: kept exact, flagged.
