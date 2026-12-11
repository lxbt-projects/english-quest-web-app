import { hubChrome } from '../data/hubCopy'

interface MissionHeaderProps {
  canGoBack: boolean
  onBack: () => void
  onExit: () => void
}

/**
 * Two controls, both always active, on every segment type
 * (rule/state-back-button-in-mission-header, version B of the 30 Oct 2026
 * mock-up review). Deliberately quiet: small and grey, so they never compete
 * with the exercise itself. "Back" re-reads earlier screens without changing
 * the score; "All missions" leaves for the Hub.
 */
export default function MissionHeader({ canGoBack, onBack, onExit }: MissionHeaderProps) {
  return (
    <div className="mx-auto mb-3 flex max-w-2xl items-center gap-4">
      <button
        type="button"
        onClick={onBack}
        disabled={!canGoBack}
        className="text-sm font-medium text-slate-500 transition hover:text-slate-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-500"
      >
        ← {hubChrome.back}
      </button>
      <button
        type="button"
        onClick={onExit}
        className="text-sm font-medium text-slate-500 transition hover:text-slate-300"
      >
        {hubChrome.allMissions}
      </button>
    </div>
  )
}
