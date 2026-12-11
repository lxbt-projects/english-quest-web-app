import { useState, useMemo } from 'react'
import type { Mission, Exercise, ExerciseItem } from '../types/mission'
import BilingualTooltip from './BilingualTooltip'
import Flashcard from './exercises/Flashcard'
import FillTheGap from './exercises/FillTheGap'
import GrammarChoice from './exercises/GrammarChoice'
import MultipleChoice from './exercises/MultipleChoice'
import SentenceBuilder from './exercises/SentenceBuilder'
import SpeedRound from './exercises/SpeedRound'

// ── Catalog entry ────────────────────────────────────────────────────────────

interface CatalogEntry {
  phaseIndex: number
  segmentIndex: number
  phaseTitle: string
  label: string
  type: string
  itemCount: number
}

// ── Component ────────────────────────────────────────────────────────────────

interface Props {
  mission: Mission
  startPhase?: number
  startSegment?: number
}

export default function DevExercisePreview({ mission, startPhase = 0, startSegment = 0 }: Props) {
  const catalog = useMemo(() => {
    const entries: CatalogEntry[] = []
    mission.phases.forEach((phase, pi) => {
      phase.segments.forEach((seg, si) => {
        if (seg.kind === 'exercise') {
          entries.push({
            phaseIndex: pi,
            segmentIndex: si,
            phaseTitle: phase.title,
            label: seg.exercise.label,
            type: seg.exercise.type,
            itemCount: seg.exercise.items.length,
          })
        }
      })
    })
    return entries
  }, [mission])

  // Clamp start position to valid exercise segment
  const firstValid = catalog.find(
    e => e.phaseIndex === startPhase && e.segmentIndex === startSegment,
  ) ?? catalog[0]

  const [phaseIndex, setPhaseIndex] = useState(firstValid?.phaseIndex ?? 0)
  const [segmentIndex, setSegmentIndex] = useState(firstValid?.segmentIndex ?? 0)
  const [itemIndex, setItemIndex] = useState(0)
  const [panelOpen, setPanelOpen] = useState(true)

  const segment = mission.phases[phaseIndex]?.segments[segmentIndex]
  const exercise: Exercise | null = segment?.kind === 'exercise' ? segment.exercise : null
  const currentItem: ExerciseItem | null = exercise?.items[itemIndex] ?? null

  function jumpTo(entry: CatalogEntry) {
    setPhaseIndex(entry.phaseIndex)
    setSegmentIndex(entry.segmentIndex)
    setItemIndex(0)
  }

  function handleComplete(_correct: boolean) {
    const nextIdx = itemIndex + 1
    if (exercise && nextIdx < exercise.items.length) {
      setItemIndex(nextIdx)
    } else {
      // Find next exercise in catalog
      const curIdx = catalog.findIndex(
        e => e.phaseIndex === phaseIndex && e.segmentIndex === segmentIndex,
      )
      const next = catalog[curIdx + 1]
      if (next) {
        jumpTo(next)
      } else {
        setItemIndex(exercise ? exercise.items.length - 1 : 0)
      }
    }
  }

  // ── Floating panel ───────────────────────────────────────────────────────────

  const panel = (
    <div className="fixed right-3 top-3 z-50">
      <button
        onClick={() => setPanelOpen(o => !o)}
        className="mb-1 rounded bg-cyan-700 px-2 py-1 text-xs font-bold text-white hover:bg-cyan-600"
      >
        {panelOpen ? 'DEV x' : 'DEV'}
      </button>
      {panelOpen && (
        <div className="max-h-[70vh] w-72 overflow-y-auto rounded-lg border border-slate-600 bg-slate-800/95 p-2 shadow-xl backdrop-blur">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Exercise Picker
          </p>
          {catalog.map((entry, i) => {
            const active =
              entry.phaseIndex === phaseIndex && entry.segmentIndex === segmentIndex
            return (
              <button
                key={i}
                onClick={() => jumpTo(entry)}
                className={`mb-1 block w-full rounded px-2 py-1.5 text-left text-xs transition ${
                  active
                    ? 'bg-cyan-600/30 text-cyan-300'
                    : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span className="font-mono text-slate-500">P{entry.phaseIndex}</span>{' '}
                {entry.label}{' '}
                <span className="text-slate-500">[{entry.type}] ({entry.itemCount})</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )

  // ── Exercise rendering ───────────────────────────────────────────────────────

  if (!exercise || !currentItem) {
    return (
      <>
        {panel}
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-600 bg-[#16213e] p-8 text-center">
          <p className="text-slate-400">
            No exercise at P{phaseIndex} S{segmentIndex}. Pick one from the panel.
          </p>
        </div>
      </>
    )
  }

  const itemLabel = `Item ${itemIndex + 1} / ${exercise.items.length}`

  return (
    <>
      {panel}
      <div className="mx-auto mb-4 max-w-2xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            P{phaseIndex} S{segmentIndex} — {exercise.label}
          </span>
          <span className="text-xs text-slate-500">{itemLabel}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <p className="text-center text-lg font-semibold text-white">
            {exercise.instruction}
          </p>
          <BilingualTooltip germanText={exercise.instructionDe} />
        </div>
      </div>

      {exercise.type === 'flashcard' && (
        <Flashcard item={currentItem} onComplete={handleComplete} />
      )}
      {exercise.type === 'fill-gap' && (
        <FillTheGap item={currentItem} onComplete={handleComplete} />
      )}
      {exercise.type === 'grammar-choice' && (
        <GrammarChoice item={currentItem} onComplete={handleComplete} />
      )}
      {exercise.type === 'multiple-choice' && (
        <MultipleChoice item={currentItem} onComplete={handleComplete} />
      )}
      {exercise.type === 'sentence-builder' && (
        <SentenceBuilder item={currentItem} onComplete={handleComplete} />
      )}
      {exercise.type === 'speed-round' && (
        <SpeedRound item={currentItem} onComplete={handleComplete} />
      )}
    </>
  )
}
