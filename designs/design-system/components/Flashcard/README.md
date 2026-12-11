# Flashcard

The English word large on a story-bordered card; the child types the German meaning.

**Source:** `src/components/exercises/Flashcard.tsx`, wrapped in `ExerciseShell` (`exercises/shared.tsx`).

## Props
`item: ExerciseItem`, `onComplete(correct, givenAnswer?)`.

## Anatomy
- Prompt: `eq-prompt--tall` (`cyan-800` border, padding `space-10` × `space-8`, centred), the word in `word` style, `white`.
- Input (`eq-input`): `radius-xl`, `anthracite`, `slate-600` border, 18px text, placeholder "German meaning…" in `slate-600`. Focus: `cyan-500` border plus a 2px `cyan-500` ring. Correct: `green-600` / `green-950`. Wrong: `red-700` / `red-950`. Disabled after answering.
- Submit: full-width `eq-btn--story` "Check", disabled until something is typed; it disappears once answered and FeedbackBox takes its place.

## Behaviour
- The input takes focus on every new item. Enter submits.
- Answers are compared by `evaluateAnswer`, which forgives case and small typos.
