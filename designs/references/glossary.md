# Canonical Product Vocabulary, English Quest Web

Project-specific. Replaces the empty starter template for this project.

Load when: naming anything in a proposal, or checking whether a term in a
mockup matches what the code and the story already call it.

The left column is what a design conversation should say. The right
column is where it lives in the codebase, so a design note can be acted
on without a translation step.

| Term | Means | In code |
| --- | --- | --- |
| Welcome | First-entry-only surface (per profile name): the Director's opening speech and profile name selection. No account | not yet built |
| Profile name | The name a child picks on Welcome. The only identity in the app; keys that child's progress and history | not yet built |
| Mission tracker | The per-profile sheet in the gitignored `results/` folder holding progress and answer history (answers, Back presses) | not yet built |
| Back | The in-mission "← Back" control next to the progress tracker; each press is logged to the mission tracker | not yet built |
| Hub | The landing surface on every entry after Welcome: character column plus mission list | `WelcomeScreen.tsx` |
| Character column | The left side of the hub, whose occupant and line are a function of progress | not yet built |
| Mission | One complete story unit a child plays end to end | `Mission`, `src/data/mission-N.ts` |
| Phase | A top-level chunk within a mission, shown as a dot in the progress bar | `phaseIndex` |
| Segment | One screen inside a phase: story, grammar, or exercise | `PhaseSegment` union |
| Item | One question inside an exercise segment | `ExerciseItem` |
| Debrief | The end-of-mission screen with the score table and CSV export | `MissionComplete.tsx` |
| Mission state | One of open, in progress, done, locked | not yet modelled |
| Messenger | The character who arrives to deliver a newly unlocked mission | not yet built |
| Reveal | The "Auf Deutsch zeigen" control that shows the German text | `StoryPanel`, `BilingualTooltip` |
| Paired German | German shown permanently below the English, italic grey | `instructionDe`, `ruleSummaryDe` |
| Bonus item | An item scored separately and excluded from `maxPoints` | `isBonus: true` |
| The Academy | The setting. Also "Meriwood Academy" | see IP policy in `AGENTS.md` |

## Naming conventions

- The protected name is never used. See `rule/copy-naming-ip-policy`.
- Characters are referred to by first name after first mention, except
  the Director, who keeps his title in user-facing copy.
- Mission numbers are stable identifiers, not positions. Mission 3 is
  Mission 3 regardless of how many are open.
- A mission is always shown as `Mission N — Title`, in every state
  (e.g. "Mission 3 — Your First Test").
- The profile name is used in copy only once, in the handover line after
  Welcome.

## Coverage gaps

- No agreed term for a mission that has been completed and then replayed.
- No term for the end-of-content state when every mission is done.
- `WelcomeScreen.tsx` is now the wrong name for the Hub, and the name it
  does have belongs to a different surface that does not exist yet.
  Splitting it into `Welcome` and `Hub` is the clean move; whichever way
  it goes, record the decision in the `README.md` decisions table.
- Resolved 14 Sep 2026: the child's chosen name is the "profile name".
  Avoid "sign-up" in copy and code; there is no account.
