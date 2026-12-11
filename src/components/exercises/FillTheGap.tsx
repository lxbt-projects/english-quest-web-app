import { useState, useRef, useEffect } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { evaluateAnswer } from '../../utils/evaluateAnswer'
import { FeedbackBox, type FeedbackState } from './shared'

interface FillTheGapProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

/**
 * FillTheGap — sentence with a ____ blank, student types the missing word.
 * The blank is highlighted in amber.
 */
export default function FillTheGap({ item, onComplete }: FillTheGapProps) {
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<FeedbackState>('idle')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInput('')
    setFeedback('idle')
    const t = setTimeout(() => inputRef.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [item.id])

  // Split prompt on ____ to render the blank inline
  const parts = item.prompt.split('____')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (feedback !== 'idle') return
    const correct = evaluateAnswer(input, item.acceptedAnswers)
    setFeedback(correct ? 'correct' : 'wrong')
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Sentence with inline blank */}
      <div className="mb-6 rounded-xl border border-cyan-800 bg-[#16213e] px-8 py-8">
        <p className="text-xl leading-relaxed text-white">
          {parts.map((part, i) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 && (
                <span className={`mx-1 inline-block min-w-[80px] rounded border-b-2 px-2 text-center font-bold ${
                  feedback === 'correct'
                    ? 'border-green-500 text-green-400'
                    : feedback === 'wrong'
                      ? 'border-red-500 text-red-400'
                      : 'border-amber-500 text-amber-400'
                }`}>
                  {feedback !== 'idle' ? (
                    feedback === 'correct' ? (
                      <span className="text-green-400">{input}</span>
                    ) : (
                      <span className="text-red-400">{input || '____'}</span>
                    )
                  ) : (
                    <span className="opacity-40">____</span>
                  )}
                </span>
              )}
            </span>
          ))}
        </p>
        {item.promptDe && (
          <p className="mt-3 text-sm text-slate-500 italic">{item.promptDe}</p>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          autoFocus
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={feedback !== 'idle'}
          placeholder="Type the missing word…"
          className={`w-full rounded-xl border px-5 py-4 text-lg text-white placeholder-slate-600 outline-none transition focus:ring-2 ${
            feedback === 'correct'
              ? 'border-green-600 bg-green-950 ring-green-600'
              : feedback === 'wrong'
                ? 'border-red-700 bg-red-950 ring-red-700'
                : 'border-slate-600 bg-[#16213e] focus:border-amber-500 focus:ring-amber-500'
          }`}
        />
        {feedback === 'idle' && (
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-xl bg-cyan-600 py-3 font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check
          </button>
        )}
      </form>

      {feedback !== 'idle' && (
        <FeedbackBox
          state={feedback}
          message={feedback === 'correct' ? item.feedback.correct : item.feedback.wrong}
          correctAnswer={feedback === 'wrong' ? item.acceptedAnswers[0] : undefined}
          onContinue={() => onComplete(feedback === 'correct', input)}
          points={item.points}
          itemId={item.id}
        />
      )}
    </div>
  )
}
