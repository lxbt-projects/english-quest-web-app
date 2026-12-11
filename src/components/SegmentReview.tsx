import type { AnswerResult, Phase, PhaseSegment } from '../types/mission'
import StoryPanel from './StoryPanel'
import GrammarPanel from './GrammarPanel'

/**
 * One line per question, not one per attempt. A retested word was answered
 * twice; the list showed it twice, side by side, with no sign that they were
 * the same word. Here the last attempt is what counts — it is the one that
 * scored — and the earlier tries are reduced to a marker.
 */
interface ReviewEntry {
  result: AnswerResult
  attempts: number
}

function groupByItem(results: AnswerResult[]): ReviewEntry[] {
  const order: string[] = []
  const byItem = new Map<string, ReviewEntry>()
  for (const result of results) {
    const existing = byItem.get(result.itemId)
    if (existing) {
      // Last attempt wins: it is the one the score was taken from.
      existing.result = result
      existing.attempts += 1
    } else {
      order.push(result.itemId)
      byItem.set(result.itemId, { result, attempts: 1 })
    }
  }
  return order.map(id => byItem.get(id)!)
}

const ORDINALS = ['', '', '2nd', '3rd', '4th', '5th']

function tryLabel(attempts: number): string {
  return `${ORDINALS[attempts] ?? `${attempts}th`} try`
}

interface SegmentReviewProps {
  segment: PhaseSegment
  phase: Phase
  results: AnswerResult[]
  canGoBack: boolean
  onBack: () => void
  onForward: () => void
  onResume: () => void
}

/**
 * A segment re-read after pressing Back. Nothing here can be answered and no
 * points change: earned scores are locked once given
 * (rule/state-back-is-read-only). Pressing Resume returns the child to the
 * first screen they have not finished.
 */
export default function SegmentReview({
  segment,
  phase,
  results,
  canGoBack,
  onBack,
  onForward,
  onResume,
}: SegmentReviewProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-800/70 bg-cyan-950/30 px-4 py-3">
        <div>
          <p className="text-sm font-bold text-cyan-300">Looking back</p>
          <p className="text-xs text-slate-400">
            {phase.title} · reading only, your points stay as they are
          </p>
          <p className="text-xs italic text-slate-500">
            Du schaust nur zurück. Deine Punkte bleiben, wie sie sind.
          </p>
        </div>
        <button
          type="button"
          onClick={onResume}
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
        >
          Continue my mission
        </button>
      </div>

      {segment.kind === 'story' && (
        <StoryPanel
          text={segment.text}
          textDe={segment.textDe}
          character={segment.character}
          isSpeech={segment.isSpeech}
          proceedLabel="Next screen"
          onProceed={onForward}
        />
      )}

      {segment.kind === 'grammar' && (
        <GrammarPanel
          introText={segment.introText}
          introTextDe={segment.introTextDe}
          ruleSummary={segment.explain.ruleSummary}
          ruleSummaryDe={segment.explain.ruleSummaryDe}
          examples={segment.explain.examples}
          proceedLabel="Next screen"
          onProceed={onForward}
        />
      )}

      {segment.kind === 'exercise' && (() => {
        const entries = groupByItem(results)
        const correctCount = entries.filter(e => e.result.correct).length
        const earned = entries.reduce((sum, e) => sum + e.result.earnedPoints, 0)
        const possible = entries.reduce((sum, e) => sum + e.result.maxPoints, 0)
        // Back now reaches the exercise in play, so this list can be a part of
        // one. Saying so stops a half-answered exercise reading as a finished
        // one with questions missing.
        const toCome = segment.exercise.items.length - entries.length

        return (
        <div className="rounded-xl border border-slate-700 bg-[#16213e] p-6">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {segment.exercise.label}
          </p>
          <p className="mt-1 text-base text-slate-300">{segment.exercise.instruction}</p>

          {entries.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">You have not answered these yet.</p>
          ) : (
            <>
              {/* One line that says how it went, before the list of questions. */}
              <p className="mt-4 rounded-lg bg-slate-800/60 px-4 py-2 text-sm text-slate-300">
                <span className="font-bold text-white">
                  {correctCount} of {entries.length}
                </span>{' '}
                correct
                <span className="mx-2 text-slate-500">·</span>
                <span className="font-bold text-amber-400">{earned}</span>
                <span className="text-slate-400"> / {possible} pts</span>
                {toCome > 0 && (
                  <>
                    <span className="mx-2 text-slate-500">·</span>
                    <span className="text-cyan-300">
                      {toCome} {toCome === 1 ? 'question' : 'questions'} still to come
                    </span>
                  </>
                )}
              </p>

              <ul className="mt-3 space-y-2">
                {entries.map(({ result, attempts }) => {
                  const item = segment.exercise.items.find(i => i.id === result.itemId)
                  return (
                    <li
                      key={result.itemId}
                      className={`rounded-lg border px-4 py-3 ${
                        result.correct
                          ? 'border-emerald-800/70 bg-emerald-950/30'
                          : 'border-red-900/70 bg-red-950/30'
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-200">{item?.prompt}</p>
                      <p className="mt-1 text-sm text-slate-300">
                        <span className="text-slate-400">Your answer: </span>
                        {result.givenAnswer && result.givenAnswer.length > 0
                          ? result.givenAnswer
                          : '—'}
                        {!result.correct && item && (
                          <>
                            <span className="ml-3 text-slate-400">Correct: </span>
                            {item.acceptedAnswers[0]}
                          </>
                        )}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide">
                        <span className={result.correct ? 'text-emerald-400' : 'text-red-400'}>
                          {result.correct ? 'Correct' : 'Wrong'}
                        </span>
                        <span className="text-slate-400">
                          {result.earnedPoints} / {result.maxPoints} pts
                        </span>
                        {attempts > 1 && (
                          <span className="rounded-full bg-slate-700/70 px-2 py-0.5 text-[0.65rem] font-bold tracking-wider text-slate-200">
                            {tryLabel(attempts)}
                          </span>
                        )}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </>
          )}

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={onBack}
              disabled={!canGoBack}
              className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-slate-400 disabled:opacity-40"
            >
              ← Screen before
            </button>
            <button
              type="button"
              onClick={onForward}
              className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-slate-400"
            >
              Next screen →
            </button>
          </div>
        </div>
        )
      })()}
    </div>
  )
}
