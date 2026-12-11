# BilingualTooltip

A round "i" beside an exercise instruction that reveals the German on press (Method B at line scale).

**Source:** `src/components/BilingualTooltip.tsx`, placed by `MissionFlow.tsx` next to `exercise.instruction`.

## Props
- `germanText: string`: the `instructionDe` of the exercise.

## Anatomy
- Button: 28px circle, `cyan-500` border at 70% over a 10% `cyan-500` fill, a bold "i" in `cyan-300`. Hover raises the fill to 20%. `aria-label="Show German translation"`, `aria-expanded` follows the state.
- Popover: `width-tooltip`, `popover` fill, `slate-600` border, `radius-xl`, `shadow-popover`, opening 36px below and right-aligned. "Deutsch" eyebrow in `cyan-300`, then the German in `small` italic `slate-200`.
- Closes on a mousedown outside.

## Use
- Only on exercise instructions (`rule/copy-exercise-instructions-reveal-german`). Story text uses the panel-scale "Auf Deutsch zeigen" control instead; feedback has no German at all.
- The glyph is the letter "i", not the ℹ️ emoji.
