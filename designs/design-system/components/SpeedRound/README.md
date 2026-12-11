# SpeedRound

A German word on a navy, amber-bordered card with a 10-second countdown ring; the child types the English before time runs out.

**Source:** `src/components/exercises/SpeedRound.tsx` (`TIMER_SECONDS = 10`).

## Props
`item: ExerciseItem` (`promptDe` is shown, else `prompt`), `onComplete(correct, givenAnswer?)`.

## Anatomy
- Prompt: `eq-card--speed` (`navy` fill, `amber-600` border), padding `space-10` × `space-8`. Eyebrow "⚡ Speed Round — type the English ⚡" in `eyebrow` `amber-500`; the word in `speed-prompt`, `amber-300`.
- Countdown ring: a 40px SVG in the card's top-right corner, radius 16, stroke 3, track `amber-900` at 40%, bar `amber-400` with round caps, the seconds in 12px bold `amber-300`. In the last two seconds bar and number turn `red-500` / `red-400`. The bar eases linearly over each second.
- Input: `eq-input--speed` (`amber-700` border, `amber-400` focus ring), placeholder "English word…".
- Submit: full-width `eq-btn--grammar` "⚡ Go".
- Timeout: `amber-950` box with an `amber-700` border, "Time's up!" in 18px bold `amber-400`, "The answer was: letter" under it. It flashes in and fades over 1.4s, then the next item starts on its own after 1.6s.

`⚡` appears only here, as a functional marker of the timed round.
