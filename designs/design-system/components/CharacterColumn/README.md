# CharacterColumn

The left column of the Hub: a character portrait, their name tag and one line that changes with the child's progress.

**Source:** the character column in `src/components/Hub.tsx` (`PORTRAITS`, `pickGuideLine`); lines in `guideLines`, `src/data/hubCopy.ts`.

## What the consumer provides
The guide line `{ character, line: { en, de } }` for the current progress state. The portrait is looked up by the character's name; a name with no portrait shows none.

## Anatomy
- Card: `anthracite`, `slate-700` border, `radius-xl`, padding `space-5` (`space-6` from 1024px). Column width 210px from 640px, 250px from 768px, `width-character` (300px) from 1024px; the mission list takes the rest. The split holds from 640px so the list is never pushed below the fold.
- Portrait: from `assets/portraits/`, full column width up to 280px, `alt=""` and `aria-hidden` (decorative). The picture fades out at its edge and sits on the card with no frame.
- Speaker tag: `tag` style, `radius-md`, `white` on `purple-700` for every guide except Vivienne, who is `rose-700`.
- Line: `body` at `leading-relaxed`, `slate-200`, then the "Auf Deutsch zeigen" link and the German in `small` italic `slate-400` (Method B).

## Portraits
| Speaker | File |
|---|---|
| Director Magnus Vale | `assets/portraits/director.png` |
| Vivienne | `assets/portraits/vivienne.png` |
| Wren & Wesley | `assets/portraits/wren-wesley.png` (one picture, not two heads) |
| Zara | `assets/portraits/zara.png` |
| Adrian | `assets/portraits/adrian.png` |
