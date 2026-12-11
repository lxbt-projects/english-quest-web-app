# GrammarChoice

A sentence with a blank and two or three large word buttons (do / does); one press answers.

**Source:** `src/components/exercises/GrammarChoice.tsx`.

## Props
`item: ExerciseItem` (`prompt` with `___`, `options` or `acceptedAnswers`), `onComplete(correct, givenAnswer?)`.

## Anatomy
- Sentence card: `cyan-800` border, centred, padding `space-8`; the sentence in `sentence` (24px, `leading-relaxed`). The blank is `eq-blank--choice` (`radius-lg`); it fills with the picked word and turns green or red.
- Choice buttons (`eq-choice`): at least 120px, `radius-xl`, 2px `cyan-700` border on `anthracite`, `choice` style in `cyan-300`, `space-4` apart and centred. Hover: `cyan-400` border, `cyan-900` fill, `white`. Press: scale 0.95.
- After the press every button is disabled: the pick turns `green-500`/`green-900`/`green-300` or `red-600`/`red-900`/`red-300`; on a wrong pick the right word is shown `green-600`/`green-950`/`green-400`; the rest go `slate-700` / `slate-600`.

## Behaviour
Options are shuffled once per item (`useMemo([item.id])`), so they never reorder under the child's finger.
