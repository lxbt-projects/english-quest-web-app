# Button

Buttons are filled by what they move forward: amber for the child's main way on, cyan for the story flow, a darker amber inside grammar and speed, outlines and text links for everything quiet.

**Source:** class strings across `src/components` (no shared Button component exists in the app; each screen writes its own Tailwind classes, collected here as `eq-btn` variants in `bundle.css`).

## Variants
| Class | Fill / text | Where the app uses it |
|---|---|---|
| `eq-btn--primary` | `amber-500` / `slate-950`, hover `amber-400` | Enter the Academy, Back to all missions, Hub row actions (see MissionRow) |
| `eq-btn--story` | `cyan-600` / `white`, hover `cyan-500` | StoryPanel proceed ("I'm ready"), Check, Check sentence |
| `eq-btn--grammar` | `amber-600` / `white`, hover `amber-500` | GrammarPanel proceed, Speed Round "⚡ Go" |
| `eq-btn--outline` | transparent, `slate-600` border, `slate-400` text | "Auf Deutsch zeigen" inside StoryPanel, Screen before / Next screen in SegmentReview |
| `eq-btn--resume` | `cyan-500` / `slate-950`, bold | "Continue my mission" in SegmentReview |
| `eq-link` | `amber-300` text, 14px semibold | "Auf Deutsch zeigen" on the Welcome card and Hub character column |
| `eq-link--quiet` | `slate-400`, underlined | The CSV download for grown-ups |

Add `eq-btn--block` for the full-width exercise submit (`rounded-xl`), and `eq-btn--sm` for 14px buttons.

## Rules
- Text is `button` (16px semibold) on large buttons and `label` (14px semibold) on small ones. Padding is `space-3` × `space-6`, radius `radius-lg`.
- Hover goes brighter, never darker. There is no press scale on ordinary buttons (only on word tiles and choice buttons).
- Disabled is `opacity: .4` and `cursor: not-allowed`, nothing else.
- Green and red fills appear only on the Continue button inside FeedbackBox, where they repeat the result. Never use them for a call to action anywhere else.
- Exercise buttons carry no German. The label is short English the child learns by using it.

## Contrast
White on `cyan-600` (3.6:1) and on `amber-600` (3.2:1) is below 4.5:1 for this text size. Kept exact from the code; flagged for a fix (for example `cyan-700` and `amber-700` fills).
