# SegmentReview

A screen the child re-reads after pressing Back: a "Looking back" banner, then the story or grammar panel read-only, or a summary of an exercise already answered.

**Source:** `src/components/SegmentReview.tsx`.

## Props
`segment`, `phase`, `results`, `canGoBack`, `onBack()`, `onForward()`, `onResume()`.

## Anatomy
- Banner: `cyan-800` border at 70% on `cyan-950` at 30%, `radius-xl`. "Looking back" in 14px bold `cyan-300`; the phase title and "reading only, your points stay as they are" in `meta` `slate-400`; the German paired in 12px italic `slate-500`. "Continue my mission" (`eq-btn--resume`) returns to the first unfinished screen.
- Story and grammar segments reuse StoryPanel and GrammarPanel with "Next screen" as the proceed label.
- Exercise segments: a plain card (padding `space-6`) with the exercise label as a section title, the instruction, a summary strip ("2 of 3 correct · 2 / 3 pts" on 60% `slate-800`), then one entry per question. Correct entries: `emerald-800` border at 70% on `emerald-950` at 30%; wrong: `red-900` at 70% on `red-950` at 30%. Each shows the prompt, "Your answer:", "Correct:" when wrong, a Correct/Wrong mark (`emerald-400` / `red-400`), the points, and a "2nd try" pill when retested.
- Navigation: two `eq-btn--outline eq-btn--sm` buttons, "← Screen before" and "Next screen →".

## Rule
Nothing here can be answered and no score changes: earned points are locked once given (`rule/state-back-is-read-only`). One line per question, the last attempt counting.
