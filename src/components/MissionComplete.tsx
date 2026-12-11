import type { AnswerResult, Mission } from '../types/mission'
import { generateCSV, downloadCSV } from '../utils/csvExport'
import { earnedForRow, missedWords } from '../progress/aggregate'

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Where a finished mission sits, as a share of the non-bonus points.
 *
 * The tone ladder, approved 4 Dec 2026. The bands exist so praise is never
 * louder than the result:
 * "Perfect" has to be earned by the score, not only by an empty list.
 */
export type ScoreBand = 'strong' | 'steady' | 'shaky'

export function scoreBand(earned: number, possible: number): ScoreBand {
  if (possible <= 0) return 'shaky'
  const share = earned / possible
  if (share >= 0.9) return 'strong'
  if (share >= 0.7) return 'steady'
  return 'shaky'
}

/**
 * What to say when nothing needs repeating. Celebrating an empty list on a
 * 0-point run told the child they had been perfect at a mission they had
 * mostly got wrong, so the band decides the sentence.
 */
const NO_MISSED_WORDS: Record<ScoreBand, { en: string; de: string }> = {
  strong: {
    en: 'Perfect — no words to repeat!',
    de: 'Perfekt — keine Wörter zum Wiederholen!',
  },
  steady: {
    en: 'No words to repeat — the vocabulary stuck. The points you lost were somewhere else.',
    de: 'Keine Wörter zum Wiederholen — die Vokabeln sitzen. Die Punkte sind woanders verloren gegangen.',
  },
  shaky: {
    en: 'No words to repeat — the vocabulary stuck. The rest of this mission is worth playing again.',
    de: 'Keine Wörter zum Wiederholen — die Vokabeln sitzen. Der Rest der Mission lohnt sich noch einmal.',
  },
}

// ── Component ─────────────────────────────────────────────────────────────────

interface MissionCompleteProps {
  mission: Mission
  allResults: AnswerResult[]
  totalEarned: number
  /** Returns to the Hub; the mission is already marked done by then. */
  onBackToHub: () => void
}

function getMissionLabel(title: string): string {
  return title.split(':')[0] ?? title
}

export default function MissionComplete({ mission, allResults, totalEarned, onBackToHub }: MissionCompleteProps) {
  const { complete } = mission
  const missed = missedWords(allResults)
  const bonusEarned = allResults
    .filter(r => r.isBonus)
    .reduce((sum, r) => sum + r.earnedPoints, 0)
  const regularEarned = totalEarned - bonusEarned
  const missionLabel = getMissionLabel(mission.title)
  const band = scoreBand(regularEarned, complete.maxPoints)
  const noMissedWords = NO_MISSED_WORDS[band]

  function handleDownload() {
    const csv = generateCSV(allResults, mission.title)
    const date = new Date().toISOString().split('T')[0]
    downloadCSV(`english-quest-${mission.id}-${date}.csv`, csv)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-fade-in-up">

      {/* ── Header ── */}
      <div className="rounded-xl border border-amber-500/60 bg-[#16213e] px-8 py-10 text-center">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-amber-500">
          {missionLabel} Complete
        </p>
        <h2 className="text-3xl font-bold text-white">{complete.stamp}</h2>
        <p className="mt-1 text-base italic text-slate-400">{complete.stampDe}</p>
        <p className="mt-6 text-4xl font-bold text-amber-400">
          {regularEarned}
          <span className="ml-1 text-xl font-normal text-slate-400">/ {complete.maxPoints} pts</span>
        </p>
        {bonusEarned > 0 && (
          <p className="mt-1 text-sm text-amber-300">+{bonusEarned} bonus</p>
        )}
      </div>

      {/* ── Score table ── */}
      <div className="rounded-xl border border-slate-700 bg-[#16213e] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3">Exercise</th>
              <th className="px-4 py-3 text-right">Max</th>
              <th className="px-4 py-3 text-right">Earned</th>
            </tr>
          </thead>
          <tbody>
            {complete.scoreTableRows.map((row, i) => {
              const earned = earnedForRow(allResults, row)
              return (
                <tr
                  key={i}
                  className={`border-b border-slate-700/50 ${row.isBonus ? 'bg-amber-950/20' : ''}`}
                >
                  <td className="px-5 py-2.5 text-slate-200">
                    {row.label}
                    {row.isBonus && (
                      <span className="ml-2 rounded-full bg-amber-600/30 px-2 py-0.5 text-xs font-bold text-amber-400">
                        BONUS
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right text-slate-400">{row.maxPoints}</td>
                  <td className={`px-4 py-2.5 text-right font-semibold ${
                    earned === row.maxPoints ? 'text-green-400' : earned > 0 ? 'text-amber-300' : 'text-slate-500'
                  }`}>
                    {earned}
                  </td>
                </tr>
              )
            })}
            {/* Total row */}
            <tr className="bg-slate-800/40">
              <td className="px-5 py-3 font-bold text-white">Total</td>
              <td className="px-4 py-3 text-right font-bold text-slate-300">{complete.maxPoints}</td>
              <td className="px-4 py-3 text-right font-bold text-amber-400">{regularEarned}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── Learning summary ── */}
      <div className="rounded-xl border border-slate-700 bg-[#16213e] px-6 py-5">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          What you learned
        </h3>
        <ul className="space-y-3">
          {complete.learningSummary.map((item, i) => (
            <li key={i}>
              <p className="font-semibold text-slate-200">{item.en}</p>
              <p className="text-sm italic text-slate-500">{item.de}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Missed words ── */}
      <div className="rounded-xl border border-slate-700 bg-[#16213e] px-6 py-5">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          Words to practise again
        </h3>
        {missed.length === 0 ? (
          <>
            <p
              className={`font-semibold ${band === 'strong' ? 'text-green-400' : 'text-slate-200'}`}
            >
              {noMissedWords.en}
            </p>
            <p className="mt-1 text-sm italic text-slate-400">{noMissedWords.de}</p>
          </>
        ) : (
          <div className="flex flex-wrap gap-2">
            {missed.map((r, i) => (
              <span
                key={i}
                className="rounded-lg border border-red-700/50 bg-red-950/40 px-3 py-1 text-sm font-semibold text-red-300"
              >
                {r.word}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Next mission teaser ── */}
      {/* Above the way out, not below it: a teaser under the exit button is
          read after the child has already left. */}
      <div className="rounded-xl border border-slate-700/50 bg-[#16213e]/60 px-6 py-5 text-center">
        <p className="text-sm font-semibold text-slate-300">{complete.nextMissionTeaser.en}</p>
        <p className="mt-1 text-sm italic text-slate-400">{complete.nextMissionTeaser.de}</p>
      </div>

      {/* ── Actions ── */}
      {/* One action in the child's row. The CSV is for a grown-up, so it sits
          underneath as a quiet link rather than beside the way out. */}
      <div className="space-y-3">
        <button
          onClick={onBackToHub}
          className="w-full rounded-xl bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          Back to all missions
        </button>
        <p className="text-center">
          <button
            onClick={handleDownload}
            className="text-sm font-medium text-slate-400 underline underline-offset-4 transition hover:text-slate-200"
          >
            Download results as CSV
          </button>
        </p>
      </div>

    </div>
  )
}
