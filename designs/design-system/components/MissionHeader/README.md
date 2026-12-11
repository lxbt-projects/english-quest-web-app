# MissionHeader

Two quiet links above every mission screen: "← Back" re-reads earlier screens without changing the score, "All missions" leaves for the Hub.

**Source:** `src/components/MissionHeader.tsx`. Copy from `hubChrome.back` and `hubChrome.allMissions` in `src/data/hubCopy.ts`.

## Props
- `canGoBack: boolean`: false on the first screen; Back is then disabled at 40% opacity.
- `onBack()`, `onExit()`.

## Use
- Sits at the top of the `width-exercise` column, `space-3` above the ProgressBar, on every segment type.
- `label` size at weight 500, `slate-500`, hover `slate-300`. Deliberately small and grey so it never competes with the exercise.
- English only (status chrome, see the bilingual rules in the brand book).
