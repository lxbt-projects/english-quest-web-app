# MissionComplete

The end of a mission: stamp and score, the score table, what was learned, words to practise again, a teaser, and one way back to the Hub.

**Source:** `src/components/MissionComplete.tsx`; content in `mission.complete` of each `src/data/mission-*.ts`.

## Props
`mission`, `allResults`, `totalEarned`, `onBackToHub()`.

## Anatomy (top to bottom, `space-6` apart)
1. Header: `anthracite`, `amber-500` border at 60%, centred, padding `space-10` × `space-8`. "Mission 1 Complete" in `eyebrow` `amber-500`; the stamp in `stamp` `white`; its German in 16px italic `slate-400`; the score in `score` `amber-400` with "/ 131 pts" in 20px `slate-400`; "+2 bonus" in `small` `amber-300` when bonus was earned.
2. Score table: 14px; header row in 12px bold uppercase `slate-500`; rows divided by `slate-700` at 50%. Earned is `green-400` when it equals Max, `amber-300` when partial, `slate-500` at zero. Bonus rows are tinted `amber-950` at 20% and carry a "BONUS" tag. The Total row sits on `slate-800` at 40%, its earned figure in `amber-400`.
3. "What you learned": section card, title in 14px bold uppercase `slate-400`, each item in semibold `slate-200` with the German paired.
4. "Words to practise again": missed words as chips (`red-300` on 40% `red-950`, `red-700` border at 50%). With none, the sentence follows the score band (strong ≥ 90%, steady ≥ 70%, shaky): only a strong run says "Perfect — no words to repeat!", in `green-400`.
5. Teaser: `slate-700` border at 50%, `anthracite` at 60%, centred, 14px semibold `slate-300` with the German below. It hints at what comes next and never names the next mission.
6. Actions: one full-width `eq-btn--primary` "Back to all missions" (`radius-xl`), and under it the quiet CSV link for grown-ups.

## Rules
- Praise is never louder than the result: the band decides the empty-list sentence.
- The teaser sits above the way out, so it is read before the child leaves.
