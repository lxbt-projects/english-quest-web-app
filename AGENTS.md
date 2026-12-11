# AGENTS.md — English Quest

Guidance for AI agents and developers working on English Quest. See
`README.md` for the product concept and technology stack.

## Architecture

English Quest is a client-side React and TypeScript application with no
backend or external API dependencies.

- `src/data/mission-N.ts` — mission content, registered in `src/App.tsx`.
- `src/types/mission.ts` — shared data contracts.
- `useMissionFlow` — mission state, navigation and scoring.
- `MissionFlow.tsx` — renders story, grammar and exercise components.
- `evaluateAnswer.ts` — central answer evaluation.
- `useProgress` — progress tracking and persistence.

A phase is an array of segments, and a segment is a discriminated union:
`story | grammar | exercise`. `MissionFlow` routes on `segment.kind`, so a
mission can order them freely and no component needs to know the sequence.
Adding a kind means extending the union, handling it in `MissionFlow`, and
writing its component.

Keep content separate from application logic. Shared components must derive
their behaviour from mission data rather than hardcoded mission IDs.

## Mission creation

Use `.claude/skills/mission-writer/` to create new missions. Its references
define the writing process, storyline, character personalities, learning
structure and data contracts.

- Start with `tasks/mission-input/MISSION-INPUT-TEMPLATE.md`.
- Read and update `tasks/mission-input/series-bible.md` to maintain story
  continuity and track learning content.
- Add the mission data and register it in `App.tsx`.
- Update Hub copy (`src/data/hubCopy.ts`), character references, unlock tests
  and scoring definitions.
- Test missions, and enforce two things the tests check and nothing else
  explains:
  1. **Score-table rows match exercise labels**, either exactly or by the
     prefix before a ` — ` separator, which is how grouped sub-exercises
     collapse into one row. Bonus rows carry `isBonus: true` and labels ending
     `— Bonus question`, and `maxPoints` sums non-bonus points only.
  2. **Every exercise needs a `theme`** — what it is *about*, as opposed to
     `category`, which is the skill it trains — to be grouped by on the
     Dashboard. An exercise without one is silently missing from that view.

All content must be original. Use **Meriwood Academy** consistently.

## Design and learning experience

Follow the design system in `designs/design-system/` and UX guidelines in
`designs/references/`. Read the relevant component specification before
changing the UI.

- Maintain the existing bilingual experience.
- Reuse shared exercise components, answer evaluation and feedback.
- Shuffle answer choices once per item, not on re-render — memoise on
  `item.id` **alone**, or the options move under the child's cursor.
- Reset an exercise's local state on `item.id` changing, or the previous
  item's answer and feedback persist into the next one.
- Sentence-building exercises must include valid decoys without introducing
  alternative correct answers.
- Feedback should explain mistakes rather than repeat the correct answer.
- The encouragement line above feedback is derived from the item id, never
  random: re-rolling it mid-render changes the words while they are being
  read.
- Timed exercises must evaluate the entered answer when time expires.
- Fix answer casing in the data (`acceptedAnswers`), never with
  capitalisation logic in components or `FeedbackBox`.
- Welcome is deliberately full-bleed and is the only screen built for a
  portrait tablet. The rest of the app is desktop-only on purpose: hover
  styles, the on-screen keyboard and the timed round all assume a mouse.

## Progress and privacy

- Store profiles, progress and answer history locally.
- Route all progress writes through `useProgress().save()`.
- Use `aggregate.ts` for all scoring and dashboard calculations.
- Keep persisted progress consistent with the event log.
- Save completed segments only. Reviewing previous screens must not change
  scores or progress.
- Item IDs are unique within a mission, not across missions.

Do not introduce accounts, external services or tracking without an explicit
product decision.

## Verification

Run `npm run verify` before committing changes.

| Command | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run verify` | Build, lint and tests |
| `npx vitest run` | Automated tests |
| `npx tsc -b` | Type checking |

Use `npx tsc -b` rather than `npx tsc --noEmit` for the full TypeScript
project: the root `tsconfig.json` has no files of its own, so `--noEmit`
checks nothing and exits 0 even on a syntax error.

Mission tests must pass for content, scoring and sentence-building changes.
