import { useEffect, useMemo, useState } from 'react'
import type { AnswerResult, Mission } from '../types/mission'
import type { Profile, ProfileProgress } from '../progress/types'
import { loadProgressReadOnly } from '../progress/storage'
import {
  TYPE_LABELS,
  buildExerciseIndex,
  missedWords,
  tallyByTheme,
  tallyByType,
  type Tally,
  type TypeTally,
} from '../progress/aggregate'
import { scoreBand, type ScoreBand } from './MissionComplete'

/**
 * Dashboard — how one child is doing across all six missions.
 *
 * This is the one surface in the app written for the adult, not the child:
 * it answers "what should we practise next?" rather than "what do I do now?".
 * It is deliberately not gated — there is nothing here a child cannot see, and
 * a password on a family learning app is friction with no threat behind it.
 *
 * It reads only the state file, through `loadProgressReadOnly`, never the
 * tracker sheet (AGENTS.md: "Never read the sheet to decide what the app
 * should show") and never the writing loader.
 *
 * Its copy is not in `hubCopy.ts`. That file mirrors `designs/hub-copy-draft.md`,
 * which is the children's bilingual Welcome and Hub copy; this screen is
 * English-only adult text and has no counterpart in the draft.
 */

interface DashboardProps {
  missions: Mission[]
  profiles: Profile[]
  onBack: () => void
}

const BAND_STYLE: Record<ScoreBand, { chip: string; word: string }> = {
  strong: { chip: 'bg-green-900 text-green-300', word: 'Strong' },
  steady: { chip: 'bg-amber-900 text-amber-300', word: 'Steady' },
  shaky: { chip: 'bg-red-900 text-red-300', word: 'Needs work' },
}

interface MissionRow {
  mission: Mission
  /** 'done' only once the mission reached its complete screen. */
  state: 'done' | 'in-progress' | 'not-started'
  earned: number
  possible: number
  /** True when the mission is finished but kept no per-item history. */
  detailMissing: boolean
  results: AnswerResult[]
}

function buildRows(missions: Mission[], progress: ProfileProgress | null): MissionRow[] {
  return missions.map(mission => {
    const saved = progress?.missions[mission.id]
    const results = saved?.results ?? []
    const earned = saved?.bestPoints ?? saved?.earnedPoints ?? 0
    const state: MissionRow['state'] = saved?.completedAt
      ? 'done'
      : (saved?.completedSegments.length ?? 0) > 0
        ? 'in-progress'
        : 'not-started'
    return {
      mission,
      state,
      earned,
      possible: mission.complete.maxPoints,
      // A mission finished before per-item history was kept — or finished and
      // then replayed, which starts the results list empty again — has a score
      // but nothing to break down. Showing it as 0% would be a lie about a
      // mission the child actually completed.
      detailMissing: state === 'done' && results.length === 0,
      results,
    }
  })
}

/**
 * One row per key, added up over every mission.
 *
 * Each mission is tallied on its own first, because item ids repeat between
 * missions; only the finished tallies are safe to add together.
 */
function mergeAcrossMissions<T>(
  rows: MissionRow[],
  tallyOf: (row: MissionRow) => Tally<T>[],
): Tally<T>[] {
  const totals = new Map<T, Tally<T>>()
  for (const row of rows) {
    for (const tally of tallyOf(row)) {
      const running = totals.get(tally.key)
      if (running) {
        running.answered += tally.answered
        running.correct += tally.correct
        running.earned += tally.earned
        running.possible += tally.possible
      } else {
        totals.set(tally.key, { ...tally })
      }
    }
  }
  // Weakest first. The adult reading this is looking for what needs work,
  // not for a league table of what already went well.
  return [...totals.values()].sort((a, b) => {
    const share = (t: Tally<T>) => (t.possible > 0 ? t.earned / t.possible : 1)
    return share(a) - share(b) || b.answered - a.answered
  })
}

/**
 * Themes that describe a format rather than a topic. They earn a row — the
 * numbers are real — but naming one as "the thing to go over" is no use:
 * you cannot sit down and practise "mixed revision".
 */
const NOT_A_LESSON = new Set(['Mixed vocabulary revision'])

/** The weakest row worth naming: enough answers to be a pattern, and below par. */
function weakest<T>(tallies: Tally<T>[], below: number): Tally<T> | undefined {
  // Three answers is not a pattern, and a near-perfect row is not a problem.
  const candidate = tallies
    .filter(tally => tally.answered >= 3 && tally.possible > 0)
    .sort((a, b) => a.earned / a.possible - b.earned / b.possible)[0]
  return candidate && candidate.earned / candidate.possible < below ? candidate : undefined
}

/** The one thing worth doing next, in a sentence. */
function recommend(
  rows: MissionRow[],
  tallies: TypeTally[],
  themeTallies: Tally<string>[],
  missed: { word: string }[],
): string {
  const played = rows.filter(row => row.state !== 'not-started')
  if (played.length === 0) return 'Nothing played yet. Mission 1 is the place to start.'

  const parts: string[] = []

  // A theme is named before a kind of exercise, because it is the thing you
  // can actually sit down and practise: "prepositions" is a lesson,
  // "speed round" is only how the question was asked.
  // A slacker threshold for themes than for exercise types: a theme is a
  // lesson you can actually go over, so it is worth naming earlier.
  const weakTheme = weakest(themeTallies.filter(tally => !NOT_A_LESSON.has(tally.key)), 0.9)
  if (weakTheme) {
    parts.push(
      `${weakTheme.key} is the weakest theme so far (${weakTheme.correct} of ${weakTheme.answered} right) — that is the one to go over.`,
    )
  }

  const weakType = weakest(tallies, 0.8)
  if (weakType && !weakTheme) {
    parts.push(
      `${TYPE_LABELS[weakType.key]} is the weakest kind of exercise so far (${weakType.correct} of ${weakType.answered} right) — worth a round of practice.`,
    )
  }

  if (missed.length > 0) {
    const sample = missed.slice(0, 3).map(m => m.word).join(', ')
    parts.push(
      missed.length <= 3
        ? `Retest these words: ${sample}.`
        : `Retest the ${missed.length} words below, starting with ${sample}.`,
    )
  }

  const inProgress = rows.find(row => row.state === 'in-progress')
  if (inProgress) {
    parts.push(`${inProgress.mission.title.split(':')[0]} is half-finished and can be picked up again.`)
  }

  if (parts.length === 0) return 'Nothing stands out — the missions played are solid all round.'
  return parts.join(' ')
}

export default function Dashboard({ missions, profiles, onBack }: DashboardProps) {
  // A single child does not need to be chosen; anyone else does.
  const [profileId, setProfileId] = useState<string | null>(
    profiles.length === 1 ? profiles[0].id : null,
  )
  const [progress, setProgress] = useState<ProfileProgress | null>(null)
  const [loading, setLoading] = useState(false)

  const profile = profiles.find(p => p.id === profileId) ?? null
  const exercises = useMemo(() => buildExerciseIndex(missions), [missions])

  useEffect(() => {
    if (!profile) {
      setProgress(null)
      return
    }
    let current = true
    setLoading(true)
    loadProgressReadOnly(profile).then(loaded => {
      if (!current) return
      setProgress(loaded)
      setLoading(false)
    })
    return () => {
      current = false
    }
  }, [profile])

  const rows = useMemo(() => buildRows(missions, progress), [missions, progress])

  /**
   * Words worth repeating, across every mission.
   *
   * Computed per mission and only then merged, because item ids are unique
   * inside a mission and not between them — every mission has an `ex-5-1-5`.
   * Deduping the flattened list would quietly drop one mission's word in
   * favour of another's.
   *
   * Then deduped again by the word itself: the same word is often both a
   * flashcard and a speed-round item, and a list that says "to be proud"
   * three times reads as a bug, not as emphasis.
   */
  const missed = useMemo(() => {
    const byWord = new Map<string, { key: string; word: string }>()
    for (const row of rows) {
      for (const result of missedWords(row.results)) {
        const word = result.word!
        if (!byWord.has(word)) {
          byWord.set(word, { key: `${row.mission.id}:${result.itemId}`, word })
        }
      }
    }
    return [...byWord.values()]
  }, [rows])

  // Per kind of exercise, added up across every mission.
  const tallies = useMemo(
    () => mergeAcrossMissions(rows, row => tallyByType(row.results, row.mission.id, exercises)),
    [rows, exercises],
  )

  /**
   * Per topic, added up across every mission. This is the view that answers
   * "what do we practise?" — "Speed round" says how a question was asked,
   * "Prepositions in questions" says what the child does not know yet.
   * A theme recurs across missions wherever the topic does, so "Word order"
   * is one row built from all five.
   */
  const themeTallies = useMemo(
    () => mergeAcrossMissions(rows, row => tallyByTheme(row.results, row.mission.id, exercises)),
    [rows, exercises],
  )

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <BackLink onBack={onBack} />
        <div className="rounded-xl border border-slate-700 bg-[#16213e] p-8">
          <h2 className="text-2xl font-bold text-amber-400">Which kid?</h2>
          <p className="mt-2 text-slate-400">Pick a name to see how they are doing.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {profiles.map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProfileId(p.id)}
                className="rounded-full border border-slate-600 bg-[#111a2e] px-5 py-2 font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
              >
                {p.name}
              </button>
            ))}
            {profiles.length === 0 && (
              <p className="text-slate-500">No names yet.</p>
            )}
          </div>
        </div>
      </div>
    )
  }

  const playedCount = rows.filter(row => row.state !== 'not-started').length
  const totalEarned = rows.reduce((sum, row) => sum + row.earned, 0)
  const totalPossible = rows
    .filter(row => row.state !== 'not-started')
    .reduce((sum, row) => sum + row.possible, 0)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackLink onBack={onBack} />

      <div className="rounded-xl border border-slate-700 bg-[#16213e] p-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-2xl font-bold text-amber-400">{profile.name}</h2>
          {profiles.length > 1 && (
            <button
              type="button"
              onClick={() => setProfileId(null)}
              className="text-sm font-semibold text-amber-300 transition hover:text-amber-200"
            >
              Pick another kid
            </button>
          )}
        </div>
        {loading ? (
          <p className="mt-4 text-slate-500">…</p>
        ) : (
          <p className="mt-2 text-slate-300">
            {playedCount === 0
              ? 'No missions played yet.'
              : `${playedCount} of ${missions.length} missions played, ${totalEarned} of ${totalPossible} points.`}
          </p>
        )}
      </div>

      {/* ── Mission by mission ── */}
      <section className="rounded-xl border border-slate-700 bg-[#16213e] p-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Across the missions
        </h3>
        <ul className="space-y-3">
          {rows.map(row => {
            const band = scoreBand(row.earned, row.possible)
            const style = BAND_STYLE[band]
            return (
              <li
                key={row.mission.id}
                className="flex flex-wrap items-center gap-3 border-b border-slate-700/60 pb-3 last:border-0 last:pb-0"
              >
                <span className="font-semibold text-slate-200">
                  {row.mission.title.split(':')[0]}
                </span>
                <span className="text-sm text-slate-500">
                  {row.mission.title.split(':').slice(1).join(':').trim()}
                </span>
                <span className="ml-auto flex items-center gap-3">
                  {row.state === 'not-started' ? (
                    <span className="rounded-full bg-slate-800 px-3 py-0.5 text-xs font-bold text-slate-400">
                      Not started
                    </span>
                  ) : (
                    <>
                      <span className="text-sm text-slate-300">
                        {row.earned} / {row.possible}
                      </span>
                      <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${style.chip}`}>
                        {row.state === 'in-progress' ? 'In progress' : style.word}
                      </span>
                    </>
                  )}
                </span>
                {row.detailMissing && (
                  <p className="w-full text-xs text-slate-500">
                    Finished, but the answer-by-answer detail was not recorded — it is not in the
                    per-exercise numbers below.
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      {/* ── Per kind of exercise ── */}
      <section className="rounded-xl border border-slate-700 bg-[#16213e] p-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          By kind of exercise
        </h3>
        {tallies.length === 0 ? (
          <p className="text-slate-500">Nothing recorded yet.</p>
        ) : (
          <ul className="space-y-3">
            {tallies.map(tally => (
              <TallyRow key={tally.key} label={TYPE_LABELS[tally.key]} tally={tally} />
            ))}
          </ul>
        )}
      </section>

      {/* ── Per topic ── */}
      <section className="rounded-xl border border-slate-700 bg-[#16213e] p-8">
        <h3 className="mb-1 text-sm font-semibold uppercase tracking-widest text-slate-500">
          By theme
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          Across all missions. A theme that comes up in more than one mission is one row.
        </p>
        {themeTallies.length === 0 ? (
          <p className="text-slate-500">Nothing recorded yet.</p>
        ) : (
          <ul className="space-y-3">
            {themeTallies.map(tally => (
              <TallyRow key={tally.key} label={tally.key} tally={tally} />
            ))}
          </ul>
        )}
      </section>

      {/* ── What to practise ── */}
      <section className="rounded-xl border border-amber-700/60 bg-[#1d1b2e] p-8">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-500">
          What to practise next
        </h3>
        <p className="leading-relaxed text-slate-200">{recommend(rows, tallies, themeTallies, missed)}</p>

        {missed.length > 0 && (
          <>
            <h4 className="mt-6 mb-2 text-sm font-semibold text-slate-400">
              Vocabulary to retest ({missed.length})
            </h4>
            <ul className="flex flex-wrap gap-2">
              {missed.map(entry => (
                <li
                  key={entry.key}
                  className="rounded-full border border-slate-600 bg-[#111a2e] px-3 py-1 text-sm text-slate-200"
                >
                  {entry.word}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}

/** One labelled bar: the same row in both breakdown panes. */
function TallyRow({ label, tally }: { label: string; tally: { answered: number; correct: number; earned: number; possible: number } }) {
  const share = tally.possible > 0 ? tally.earned / tally.possible : 0
  return (
    <li className="flex items-center gap-4">
      <span className="w-44 shrink-0 text-sm text-slate-300">{label}</span>
      <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
        <span
          className={`block h-full rounded-full ${
            share >= 0.9 ? 'bg-green-500' : share >= 0.7 ? 'bg-amber-500' : 'bg-red-500'
          }`}
          style={{ width: `${Math.round(share * 100)}%` }}
        />
      </span>
      <span className="w-28 shrink-0 text-right text-sm text-slate-400">
        {tally.correct} / {tally.answered} right
      </span>
    </li>
  )
}

function BackLink({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="text-sm font-semibold text-slate-400 transition hover:text-slate-200"
    >
      ← All missions
    </button>
  )
}
