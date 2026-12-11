import { useState, useRef, useEffect } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { evaluateAnswer } from '../../utils/evaluateAnswer'
import { FeedbackBox, ExerciseShell, type FeedbackState } from './shared'

interface FlashcardProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

/**
 * Split a carrier sentence on its `**…**` markers and render the marked parts
 * in amber. Splitting on the marker mirrors how `FillTheGap` splits a prompt
 * on `____`: odd segments are the marked ones, because a split always
 * alternates. More than one marked word in a sentence therefore works for
 * free, which "Who is this letter for?" needs.
 */
function highlightTarget(sentence: string): React.ReactNode[] {
  return sentence.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-amber-300">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

/**
 * Flashcard — English word shown prominently, student types the German meaning.
 * Used in Pack A, B, C vocabulary exercises.
 *
 * With `item.sentence` set, the word sits in a sentence with the target in
 * amber instead of standing alone. The answer is unchanged either way.
 */
export default function Flashcard({ item, onComplete }: FlashcardProps) {
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<FeedbackState>('idle')
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input on mount and on new item
  useEffect(() => {
    setInput('')
    setFeedback('idle')
    // Defer focus so the input is enabled and rendered before we focus
    const t = setTimeout(() => inputRef.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [item.id])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (feedback !== 'idle') return
    const correct = evaluateAnswer(input, item.acceptedAnswers)
    setFeedback(correct ? 'correct' : 'wrong')
  }

  function handleContinue() {
    onComplete(feedback === 'correct', input)
  }

  return (
    <ExerciseShell
      prompt={
        item.sentence ? (
          <p className="text-lg leading-relaxed text-slate-300">
            {highlightTarget(item.sentence)}
          </p>
        ) : (
          <p className="text-lg font-bold tracking-wide text-white">
            {item.prompt}
          </p>
        )
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          autoFocus
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={feedback !== 'idle'}
          placeholder="German meaning…"
          className={`w-full rounded-xl border px-5 py-4 text-lg text-white placeholder-slate-600 outline-none transition focus:ring-2 ${
            feedback === 'correct'
              ? 'border-green-600 bg-green-950 ring-green-600'
              : feedback === 'wrong'
                ? 'border-red-700 bg-red-950 ring-red-700'
                : 'border-slate-600 bg-[#16213e] focus:border-cyan-500 focus:ring-cyan-500'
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
          onContinue={handleContinue}
          points={item.points}
          itemId={item.id}
        />
      )}
    </ExerciseShell>
  )
}
