# StoryPanel

A story screen: narration or a character's spoken line on a cyan-bordered card, with a cyan proceed button and the German behind "Auf Deutsch zeigen".

**Source:** `src/components/StoryPanel.tsx`. Character colours live in its `characterColors` map, the source of truth per `AGENTS.md`.

## Props
`text`, `textDe?`, `character?`, `isSpeech?`, `proceedLabel`, `onProceed()`.

## Anatomy
- Card: `eq-card--story` (`anthracite`, `cyan-800` border, `radius-xl`, padding `space-8`) inside the `width-exercise` column.
- Speaker badge (when `character` is set): `radius-full`, 14px bold `white` on the character's colour.
- Speech (`isSpeech`): `slate-200`, a 2px left border in the character's colour, `space-4` indent. Narration: italic `slate-300`, no border. Both keep line breaks (`pre-wrap`).
- German: revealed below a `slate-700` rule in `german` style. The reveal button disappears once pressed, and resets with every new panel.
- Actions: `eq-btn--story` with the segment's `proceedLabel` ("I'm ready"), then the `eq-btn--outline` reveal.

## Character colours
| Character | Token |
|---|---|
| Adrian (player character) | `blue-700` |
| Director Magnus Vale ("Vale") | `purple-700` |
| Vivienne | `rose-700` |
| Zara | `emerald-700` |
| Wren, and "Wren & Wesley" | `orange-600` |
| Wesley | `teal-600` |
| anyone else | `cyan-700` |

A name matches by substring, first entry wins, so "Wren & Wesley" stays orange. Give any new speaker a colour here before they speak. Use these colours only for that character's badge and speech border.

White text on `orange-600` (3.6:1) and `teal-600` (3.7:1) misses 4.5:1 at 14px bold: kept exact, flagged.
