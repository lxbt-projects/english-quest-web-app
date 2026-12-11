# ProfileBar

The strip at the top of the Hub that shows who is playing and switches between children on the same machine.

**Source:** the profiles block of `src/components/Hub.tsx`. Copy: `hubChrome.addName`, `hubChrome.playingAs` in `src/data/hubCopy.ts`.

## What the consumer provides
`profiles`, `activeProfile`, `onSelectProfile(id)`, `onAddProfile()`.

## Anatomy
- Bar: `panel` fill, `slate-700` border, `radius-xl`, padding `space-3` × `space-4`, items `space-3` apart, wrapping.
- Profile chip (`eq-profile`): a pill with a 24px initial disc and the name in `label`. Inactive: `chip` fill, `slate-600` border, `slate-300` text, `slate-500` disc. Active: `amber-400` border, 10% `amber-500` fill, `amber-300` text, `amber-400` disc, `aria-pressed="true"`.
- "+ Add a name": the same pill with a dashed `slate-600` border and no fill.
- "Playing as Mia": `meta` in `slate-500`, pushed to the right.

The Welcome card uses the same chip at 16px with a 28px disc (`eq-profile--lg`), hovering to `amber-400` / `amber-200`.
