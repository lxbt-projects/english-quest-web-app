import { useState, useEffect, useMemo } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { evaluateAnswer } from '../../utils/evaluateAnswer'
import { FeedbackBox, type FeedbackState } from './shared'
import { shuffledTiles } from './shuffle'

interface SentenceBuilderProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

/**
 * SentenceBuilder — word tiles shown in scrambled order.
 * Click a tile in the bank to add it to the answer row.
 * Click a tile in the answer row to send it back to the slot it came from.
 * Submit compares the arranged sentence against acceptedAnswers.
 * No drag-and-drop library (P0 constraint).
 *
 * The bank is a fixed set of slots, not a shrinking list. A picked tile
 * leaves a dimmed placeholder behind and returns to that same slot, so the
 * tiles never reflow under the child's cursor mid-sentence.
 *
 * Not every tile has to be used: the bank may hold spares that belong in no
 * correct sentence. "Check sentence" is therefore live as soon as one tile
 * is placed, and a sentence built from the wrong tiles gets ordinary
 * wrong-answer feedback instead of a button that silently refuses to work.
 */
export default function SentenceBuilder({ item, onComplete }: SentenceBuilderProps) {
  /** Indices into `startingTiles`, in the order the child placed them. */
  const [arranged, setArranged] = useState<number[]>([])
  const [feedback, setFeedback] = useState<FeedbackState>('idle')
  const [showHint, setShowHint] = useState(false)

  // Shuffled here rather than in the mission data, so tiles written in the
  // correct order cannot give the sentence away.
  // Keyed on item.id alone: reshuffling on a re-render would move the tiles
  // under the child's finger.
  const startingTiles = useMemo(
    () => shuffledTiles(item.tiles ?? [], item.correctOrder),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.id],
  )

  // Reset on new item
  useEffect(() => {
    setArranged([])
    setFeedback('idle')
    setShowHint(false)
  }, [item.id, startingTiles])

  const placed = new Set(arranged)

  function pickFromBank(index: number) {
    if (feedback !== 'idle' || placed.has(index)) return
    setArranged(prev => [...prev, index])
  }

  function returnToBank(position: number) {
    if (feedback !== 'idle') return
    setArranged(prev => prev.filter((_, i) => i !== position))
  }

  function handleSubmit() {
    if (feedback !== 'idle' || arranged.length === 0) return
    const studentSentence = arranged.map(i => startingTiles[i]).join(' ')
    const correct = evaluateAnswer(studentSentence, item.acceptedAnswers)
    setFeedback(correct ? 'correct' : 'wrong')
  }

  const correctSentence = item.correctOrder?.join(' ') ?? item.acceptedAnswers[0]
  const studentSentence = arranged.map(i => startingTiles[i]).join(' ')

  return (
    <div className="mx-auto max-w-2xl">
      {/*
        Prompt hint -- only the German translation, never item.prompt, which
        reveals the correct order.

        It starts closed. Shown straight away it is not a hint: it is the
        sentence, and the task collapses into translating it word by word.
        Closed, the child tries the tiles first and asks for the German only
        when stuck. Same amber toggle as the Hub and Welcome reveals, so it
        can be closed again too.
      */}
      {item.promptDe && (
        <div className="mb-4 rounded-xl border border-cyan-800 bg-[#16213e] px-6 py-4">
          <button
            type="button"
            onClick={() => setShowHint(prev => !prev)}
            aria-expanded={showHint}
            className="text-sm font-semibold text-amber-300 transition hover:text-amber-200"
          >
            {showHint ? 'Hide the hint' : 'Show the hint'}
          </button>
          {showHint && <p className="mt-2 text-slate-400 italic">{item.promptDe}</p>}
        </div>
      )}

      {/* Answer row */}
      <div
        className={`mb-4 min-h-[64px] rounded-xl border-2 px-4 py-3 ${
          feedback === 'correct'
            ? 'border-green-600 bg-green-950'
            : feedback === 'wrong'
              ? 'border-red-700 bg-red-950'
              : 'border-amber-700 bg-[#16213e]'
        }`}
      >
        {arranged.length === 0 ? (
          <p className="select-none text-slate-500 italic">
            Click words below to build your sentence…
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {arranged.map((tileIndex, position) => (
              <button
                key={`arranged-${position}-${tileIndex}`}
                onClick={() => returnToBank(position)}
                disabled={feedback !== 'idle'}
                className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
                  feedback !== 'idle'
                    ? 'cursor-default border-slate-600 text-slate-300'
                    : 'border-amber-600 bg-amber-900 text-amber-200 hover:border-amber-400 hover:bg-amber-800 active:scale-95'
                }`}
              >
                {startingTiles[tileIndex]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Word bank — fixed slots; a picked tile leaves its placeholder behind */}
      <div className="mb-4 flex min-h-[48px] flex-wrap gap-2 rounded-xl border border-slate-700 bg-[#0f0f1a] px-4 py-3">
        {startingTiles.map((tile, i) =>
          placed.has(i) ? (
            <span
              key={`slot-${i}`}
              aria-hidden="true"
              className="select-none rounded-lg border border-dashed border-slate-700 px-3 py-1.5 text-sm font-semibold text-slate-700"
            >
              {tile}
            </span>
          ) : (
            <button
              key={`slot-${i}`}
              onClick={() => pickFromBank(i)}
              disabled={feedback !== 'idle'}
              className="rounded-lg border border-slate-600 bg-[#16213e] px-3 py-1.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-500 hover:bg-cyan-950 hover:text-white active:scale-95 disabled:cursor-default disabled:opacity-40"
            >
              {tile}
            </button>
          ),
        )}
      </div>

      {/* Submit */}
      {feedback === 'idle' && (
        <button
          onClick={handleSubmit}
          disabled={arranged.length === 0}
          className="w-full rounded-xl bg-cyan-600 py-3 font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Check sentence
        </button>
      )}

      {feedback !== 'idle' && (
        <FeedbackBox
          state={feedback}
          message={feedback === 'correct' ? item.feedback.correct : item.feedback.wrong}
          correctAnswer={feedback === 'wrong' ? correctSentence : undefined}
          onContinue={() => onComplete(feedback === 'correct', studentSentence)}
          points={item.points}
          itemId={item.id}
        />
      )}
    </div>
  )
}
