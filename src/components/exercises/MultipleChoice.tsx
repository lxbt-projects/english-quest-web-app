import { useState, useEffect, useMemo } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { FeedbackBox, type FeedbackState } from './shared'
import { shuffled } from './shuffle'

interface MultipleChoiceProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

/**
 * MultipleChoice — question + 3–4 clickable option cards.
 * Clicking an option gives immediate feedback — no submit step.
 */
export default function MultipleChoice({ item, onComplete }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState>('idle')

  useEffect(() => {
    setSelected(null)
    setFeedback('idle')
  }, [item.id])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const options = useMemo(() => shuffled(item.options ?? []), [item.id])

  function handleSelect(option: string) {
    if (feedback !== 'idle') return
    const correct = item.acceptedAnswers
      .map(a => a.trim().toLowerCase())
      .includes(option.trim().toLowerCase())
    setSelected(option)
    setFeedback(correct ? 'correct' : 'wrong')
  }

  function cardClass(option: string): string {
    const base =
      'w-full rounded-xl border-2 px-5 py-4 text-left text-base font-medium transition '
    if (feedback === 'idle') {
      return base + 'border-slate-600 bg-[#16213e] text-slate-200 hover:border-cyan-500 hover:bg-cyan-950 hover:text-white cursor-pointer'
    }
    const isSelected = option === selected
    const isCorrect = item.acceptedAnswers.map(a => a.toLowerCase()).includes(option.toLowerCase())
    if (isSelected && feedback === 'correct') {
      return base + 'border-green-500 bg-green-900 text-green-200 cursor-default'
    }
    if (isSelected && feedback === 'wrong') {
      return base + 'border-red-600 bg-red-900 text-red-200 cursor-default'
    }
    if (!isSelected && isCorrect && feedback === 'wrong') {
      return base + 'border-green-600 bg-green-950 text-green-300 cursor-default'
    }
    return base + 'border-slate-700 bg-[#16213e] text-slate-600 cursor-default opacity-50'
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Question */}
      <div className="mb-6 rounded-xl border border-cyan-800 bg-[#16213e] px-8 py-6">
        <p className="text-xl font-semibold text-white">{item.prompt}</p>
        {item.promptDe && (
          <p className="mt-2 text-sm italic text-slate-500">{item.promptDe}</p>
        )}
        {item.isBonus && (
          <span className="mt-2 inline-block rounded-full bg-amber-700 px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-amber-200">
            Bonus
          </span>
        )}
      </div>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {options.map(option => (
          <button
            key={option}
            className={cardClass(option)}
            onClick={() => handleSelect(option)}
            disabled={feedback !== 'idle'}
          >
            {option}
          </button>
        ))}
      </div>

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
