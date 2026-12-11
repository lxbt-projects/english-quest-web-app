# MissionRow

One row per mission on the Hub, in fixed order: title, one-line blurb, the German paired underneath, and one action box at the end.

**Source:** the mission list in `src/components/Hub.tsx`; state from `getMissionState` in `src/progress/missionState.ts`; blurbs in `missionBlurbs`, planned rows in `plannedRows` (`src/data/hubCopy.ts`).

## States
| State | Row | Status pill | Action box |
|---|---|---|---|
| open | `amber-400` border, `row-open` fill, `ring-open`; title `amber-300` | none | "Start" |
| in-progress | as open | "In progress", `cyan-300` on 15% `cyan-400` | "Continue" |
| done | `slate-700` border, `anthracite`; title `slate-200` | "Done", `emerald-400` on 15% `emerald-500` | "Play again" |
| locked | as done | none | "Locked" chip |
| planned (no data yet) | as locked at 60% opacity | none | "Locked" (or "Soon") |

## Anatomy
- Row: `radius-xl`, padding `space-4` × `space-5`, rows `space-3` apart.
- Title: `row-title`, written "Mission 1 — The Midnight Letter" (label, em dash, name).
- Blurb: `small`, `slate-400`. German line: `meta` italic `slate-500`, "German title · German blurb".
- Action box: always `width-action` (128px), `radius-lg`, 14px bold. Live actions are `amber-500` / `slate-950`; Locked is an uppercase chip on 60% `slate-800` with a `slate-700` border, `aria-disabled`.

## Rules
- Every row ends in the same box, whatever the state, so the column reads as a column.
- A locked row states what opens it in its own text ("Finish Mission 5 to open."), paired in German, because that line is the gate.
- Status words (Done, In progress, Locked) stay English only.
