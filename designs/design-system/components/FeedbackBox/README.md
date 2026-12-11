# FeedbackBox

The strip that appears under an answer: a glyph and the item's feedback line, the points on a correct answer, the right answer on a wrong one, and Continue.

**Source:** `FeedbackBox` in `src/components/exercises/shared.tsx`; used by every exercise type.

## Props
`state: 'correct' | 'wrong'`, `message`, `correctAnswer?` (shown on wrong), `points`, `onContinue()`.

## Anatomy
- Box: `radius-xl`, 1px border, padding `space-4` × `space-6`, `space-4` under the exercise. Correct: `green-600` border on `green-950`. Wrong: `red-700` on `red-950`.
- Head: `✓` or `✗` at 20px (`green-400` / `red-400`), the message in semibold (`green-300` / `red-300`), and on correct a "+1 pt" pill on the right (`white` on `amber-600`, 14px bold).
- Wrong only: "Correct answer: ruhig" in `small` `slate-400` with the answer in semibold `white`.
- Continue: 14px semibold `white`, `radius-lg`, padding `space-2` × `space-5`. `green-700` (hover `green-600`) on correct, `red-800` (hover `red-700`) on wrong. Focus ring: 2px white at 70% outside a 2px `slate-950` offset.

## Behaviour
- Continue takes focus when the box appears, so Enter or Space moves on. Answering disables the input, which would otherwise drop focus to the page.
- Motion: correct pops in (`popIn`, 0.3s) and pulses `glow-correct` once (0.6s); the points pill fades up; wrong shakes (0.4s).
- English only: the child has already acted, so a translation teaches nothing here.
