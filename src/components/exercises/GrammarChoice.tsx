import { useState, useEffect, useMemo } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { FeedbackBox, type FeedbackState } from './shared'
import { shuffled } from './shuffle'

interface GrammarChoiceProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

/**
 * GrammarChoice — sentence with a blank, 2–3 large buttons (e.g. "do"/"does").
 * Clicking a button gives immediate feedback — no submit step.
 */
export default function GrammarChoice({ item, onComplete }: GrammarChoiceProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState>('idle')

  // Reset state when advancing to the next item
  useEffect(() => {
    setSelected(null)
    setFeedback('idle')
  }, [item.id])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const options = useMemo(() => shuffled(item.options ?? item.acceptedAnswers), [item.id])

  // Split prompt on ___ variants
  const parts = item.prompt.split(/___+/)

  function handleSelect(option: string) {
    if (feedback !== 'idle') return
    const correct = item.acceptedAnswers
      .map(a => a.trim().toLowerCase())
      .includes(option.trim().toLowerCase())
    setSelected(option)
    setFeedback(correct ? 'correct' : 'wrong')
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Sentence with blank */}
      <div className="mb-8 rounded-xl border border-cyan-800 bg-[#16213e] px-8 py-8 text-center">
        <p className="text-2xl leading-relaxed text-white">
          {parts.map((part, i) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 && (
                <span
                  className={`mx-2 inline-block min-w-[80px] rounded-lg border-b-2 px-3 py-0.5 font-bold ${
                    feedback === 'idle'
                      ? 'border-amber-500 text-amber-400'
                      : feedback === 'correct'
                        ? 'border-green-500 text-green-400'
                        : 'border-red-500 text-red-400'
                  }`}
                >
                  {selected ?? '___'}
                </span>
              )}
            </span>
          ))}
        </p>
      </div>

      {/* Choice buttons */}
      {feedback === 'idle' && (
        <div className="flex flex-wrap justify-center gap-4">
          {options.map(option => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className="min-w-[120px] rounded-xl border-2 border-cyan-700 bg-[#16213e] px-8 py-5 text-2xl font-bold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-900 hover:text-white active:scale-95"
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {/* Result buttons (disabled, coloured) */}
      {feedback !== 'idle' && (
        <div className="flex flex-wrap justify-center gap-4">
          {options.map(option => {
            const isSelected = option === selected
            const isCorrectAnswer = item.acceptedAnswers
              .map(a => a.toLowerCase())
              .includes(option.toLowerCase())
            let cls = 'min-w-[120px] rounded-xl border-2 px-8 py-5 text-2xl font-bold cursor-default '
            if (isSelected && feedback === 'correct') {
              cls += 'border-green-500 bg-green-900 text-green-300'
            } else if (isSelected && feedback === 'wrong') {
              cls += 'border-red-600 bg-red-900 text-red-300'
            } else if (!isSelected && isCorrectAnswer && feedback === 'wrong') {
              cls += 'border-green-600 bg-green-950 text-green-400'
            } else {
              cls += 'border-slate-700 bg-[#16213e] text-slate-600'
            }
            return (
              <button key={option} className={cls} disabled>
                {option}
              </button>
            )
          })}
        </div>
      )}

      {feedback !== 'idle' && (
        <FeedbackBox
          state={feedback}
          message={feedback === 'correct' ? item.feedback.correct : item.feedback.wrong}
          correctAnswer={feedback === 'wrong' ? item.acceptedAnswers[0] : undefined}
          onContinue={() => onComplete(feedback === 'correct', selected ?? '')}
          points={item.points}
          itemId={item.id}
        />
      )}
    </div>
  )
}
