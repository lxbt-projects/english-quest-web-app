import { useState, useEffect } from 'react'
import { useSpeech } from '../hooks/useSpeech'
// The palette moved to `utils/characterColors.ts` on 5 Dec 2026 so the phase
// beat's speaker label could use the same colours.
import { getCharacterStyle } from '../utils/characterColors'

interface StoryPanelProps {
  text: string
  textDe?: string
  character?: string
  isSpeech?: boolean
  proceedLabel: string
  onProceed: () => void
}

export default function StoryPanel({
  text,
  textDe,
  character,
  isSpeech,
  proceedLabel,
  onProceed,
}: StoryPanelProps) {
  const [showGerman, setShowGerman] = useState(false)
  const speech = useSpeech(text)

  useEffect(() => {
    setShowGerman(false)
  }, [text])

  const charStyle = character ? getCharacterStyle(character) : null

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-cyan-800 bg-[#16213e] p-8">
      {character && (
        <span
          className={`mb-3 inline-block rounded-full px-3 py-1 text-sm font-bold text-white ${charStyle!.badge}`}
        >
          {character}
        </span>
      )}

      {/* Speech vs narration: spoken lines get a left-border quote block in the character's accent colour */}
      {isSpeech && charStyle ? (
        <p className={`whitespace-pre-wrap border-l-2 pl-4 text-slate-200 ${charStyle.border}`}>
          {text}
        </p>
      ) : (
        <p className="whitespace-pre-wrap italic text-slate-300">{text}</p>
      )}

      {showGerman && textDe && (
        <p className="mt-4 whitespace-pre-wrap border-t border-slate-700 pt-4 text-sm italic text-slate-500">
          {textDe}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={onProceed}
          className="rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white hover:bg-cyan-500"
        >
          {proceedLabel}
        </button>
        {speech.available && (
          <button
            onClick={speech.toggle}
            aria-pressed={speech.speaking}
            className="rounded-lg border border-amber-600 bg-transparent px-6 py-3 font-semibold text-amber-300 transition hover:border-amber-400 hover:text-amber-200"
          >
            {speech.speaking ? '◼ Stop' : '▶ Listen'}
          </button>
        )}
        {textDe && !showGerman && (
          <button
            onClick={() => setShowGerman(true)}
            className="rounded-lg border border-slate-600 bg-transparent px-6 py-3 font-semibold text-slate-400 transition hover:border-slate-400 hover:text-slate-200"
          >
            Auf Deutsch zeigen
          </button>
        )}
      </div>
    </div>
  )
}
