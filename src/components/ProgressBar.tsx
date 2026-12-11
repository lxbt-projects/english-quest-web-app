interface ProgressBarProps {
  phaseIndex: number
  totalPhases: number
  /**
   * The mission the child is in, named on every screen
   * (rule/nav-progress-is-the-path-indicator). It used to show the phase
   * title here ("Cold Open"), which named a part of the mission no child
   * asked about and never named the mission itself.
   */
  missionTitle: string
  itemIndexInExercise: number
  totalItemsInExercise: number
  runningTotal: number
  /** Whether we're inside an exercise segment (shows item-level detail) */
  showExerciseProgress: boolean
}

/**
 * Presentational only. Shows where the child is (mission, phase dots, item
 * counter) and what they have earned.
 *
 * There is deliberately no filling bar: it tracked answered items, sat under
 * a points badge, and read as a points meter. The phase dots carry position
 * on their own.
 */
export default function ProgressBar({
  phaseIndex,
  totalPhases,
  missionTitle,
  itemIndexInExercise,
  totalItemsInExercise,
  runningTotal,
  showExerciseProgress,
}: ProgressBarProps) {
  return (
    <div className="mx-auto mb-8 max-w-2xl">
      {/* Top row: mission title + points badge */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-300">
          {missionTitle}
        </span>
        <span className="shrink-0 rounded-full bg-amber-600/20 px-3 py-0.5 text-sm font-bold text-amber-400">
          {runningTotal} pts
        </span>
      </div>

      {/* Phase dots + item counter */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPhases }, (_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i < phaseIndex
                  ? 'w-5 bg-emerald-500'
                  : i === phaseIndex
                    ? 'w-5 bg-cyan-400'
                    : 'w-2 bg-slate-600'
              }`}
            />
          ))}
        </div>

        {/* Exercise item counter (only during exercises) */}
        {showExerciseProgress && totalItemsInExercise > 0 && (
          <span className="text-xs text-slate-400">
            Question {Math.min(itemIndexInExercise + 1, totalItemsInExercise)} / {totalItemsInExercise}
          </span>
        )}
      </div>
    </div>
  )
}
