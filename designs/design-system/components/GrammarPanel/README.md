# GrammarPanel

A grammar screen: an intro line, the rule in a monospace box with its German, worked examples, and an amber proceed button.

**Source:** `src/components/GrammarPanel.tsx`.

## Props
`introText`, `introTextDe`, `ruleSummary`, `ruleSummaryDe`, `examples: { en, de }[]`, `proceedLabel`, `onProceed()`.

## Anatomy
- Card: `eq-card--grammar` (`anthracite`, `amber-700` border, `radius-xl`, padding `space-8`).
- Intro: `body` in `slate-300`, German paired below in `german` (Method A: the rule is what the child has to understand to act).
- Rule box: `navy` fill, `amber-600` border, `radius-lg`, padding `space-4`. The rule in `rule` style (monospace, `amber-300`, line breaks kept), its German in `german`, then the examples: English in 14px semibold `white`, German after an em dash in `slate-400`.
- Proceed: `eq-btn--grammar` (`amber-600`, white text).

The monospace face is the system's default mono stack (Tailwind `font-mono`); no web font is loaded for it.
