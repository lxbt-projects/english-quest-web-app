# ProgressBar

Where the child is and what they have earned: the mission title, a points pill, one dot per phase and a question counter during exercises.

**Source:** `src/components/ProgressBar.tsx`.

## Props
`phaseIndex`, `totalPhases`, `missionTitle`, `itemIndexInExercise`, `totalItemsInExercise`, `runningTotal`, `showExerciseProgress`.

## Anatomy
- Mission title: `label`, `slate-300`. It names the mission, never the phase ("Cold Open" named a part no child asked about).
- Points pill: `amber-400` on `amber-600` at 20%, `radius-full`, "23 pts".
- Phase dots: 8px tall pills, `space-1.5` apart. Done: 20px wide, `emerald-500`. Current: 20px, `cyan-400`. Ahead: 8px, `slate-600`. Width animates over 300ms.
- Counter: `meta`, `slate-400`, "Question 4 / 9", only inside an exercise.

## Don't
- No filling bar. The app removed it because it sat under the points pill and read as a points meter; the dots carry position on their own.
- Don't put it beside the card. It sits above, `space-8` over the content.
