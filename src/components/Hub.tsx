import { useState } from 'react'
import type { Mission } from '../types/mission'
import type { MissionProgress, Profile } from '../progress/types'
import {
  currentInProgressMission,
  getGuideState,
  getMissionState,
  latestDoneMission,
} from '../progress/missionState'
import {
  guideLines,
  hubChrome,
  missionBlurbs,
  missionThreeComingSoon,
  plannedRows,
  type GuideLine,
} from '../data/hubCopy'
import { portraitFiles, portraitSrc } from '../utils/characterPortraits'

interface HubProps {
  missions: Mission[]
  profiles: Profile[]
  activeProfile: Profile
  progressByMission: Record<string, MissionProgress>
  onSelectProfile: (profileId: string) => void
  onAddProfile: () => void
  onStartMission: (missionId: string) => void
  /** Opens the cross-mission results view. */
  onOpenDashboard: () => void
}

/**
 * The heads in `public/characters/`, keyed by the name the guide line speaks
 * under. Cut from the character sheet by `scripts/make-portraits.py`, each one
 * fading out at the edge so it sits on the panel rather than in a frame.
 * The twins are one picture, laptop and all, not two heads side by side.
 * A name with no entry falls back to no portrait.
 */
/**
 * Every row ends in the same box, whatever the state: Start, Continue, Play
 * again, or a dead Locked chip. One size, so the column reads as a column
 * (rule/nav-locked-rows-state-their-condition keeps the reason in the row text).
 */
const ACTION_BOX =
  'inline-flex w-32 shrink-0 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-bold'

function missionLabel(title: string): string {
  return title.split(':')[0] ?? title
}

function missionName(title: string): string {
  const rest = title.includes(':') ? title.split(':').slice(1).join(':').trim() : title
  return rest
}

/** Which character speaks, and what they say, purely as a function of progress. */
function pickGuideLine(
  orderedIds: string[],
  progressByMission: Record<string, MissionProgress>,
): GuideLine {
  const state = getGuideState(orderedIds, progressByMission)

  if (state === 'everything-done') return guideLines.allDone

  if (state === 'in-progress') {
    const started = currentInProgressMission(orderedIds, progressByMission)
    if (started && guideLines.inProgress[started]) return guideLines.inProgress[started]
    // A mission in play with no line of its own falls through to the guide
    // who introduced it, rather than back to "nothing started".
  }

  // Once a mission is finished, its guide hands over to the next one. This
  // covers both the opening pair being done (Vivienne, Mission 3) and every
  // later mission, which is what the column used to miss.
  if (state === 'opening-pair-done' || state === 'mission-done' || state === 'in-progress') {
    const latest = latestDoneMission(orderedIds, progressByMission)
    if (latest && guideLines.afterDone[latest]) return guideLines.afterDone[latest]
  }

  if (state === 'one-of-two-done') {
    const finished = orderedIds.find(
      id => getMissionState(id, orderedIds, progressByMission) === 'done',
    )
    if (finished && guideLines.oneDone[finished]) return guideLines.oneDone[finished]
  }

  return guideLines.nothingStarted
}

export default function Hub({
  missions,
  profiles,
  activeProfile,
  progressByMission,
  onSelectProfile,
  onAddProfile,
  onStartMission,
  onOpenDashboard,
}: HubProps) {
  const [showGerman, setShowGerman] = useState(false)
  const orderedIds = missions.map(mission => mission.id)
  const guide = pickGuideLine(orderedIds, progressByMission)
  const portraits = portraitFiles(guide.character)

  // Mission 3 is unlocked once 1 and 2 are done, but has no content yet.
  const missionThreeOpen =
    getMissionState('mission-3', [...orderedIds, 'mission-3'], progressByMission) !== 'locked'

  return (
    <section className="mx-auto max-w-5xl animate-fade-in-up">
      {/* ── Profiles ── */}
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-700 bg-[#0f182d] px-4 py-3">
        {profiles.map(profile => {
          const active = profile.id === activeProfile.id
          return (
            <button
              key={profile.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectProfile(profile.id)}
              className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold transition ${
                active
                  ? 'border-amber-400 bg-amber-500/10 text-amber-300'
                  : 'border-slate-600 bg-[#111a2e] text-slate-300 hover:border-slate-400'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-slate-950 ${
                  active ? 'bg-amber-400' : 'bg-slate-500'
                }`}
              >
                {profile.name.charAt(0).toUpperCase()}
              </span>
              {profile.name}
            </button>
          )
        })}
        <button
          type="button"
          onClick={onAddProfile}
          className="rounded-full border border-dashed border-slate-600 px-4 py-1.5 text-sm font-semibold text-slate-400 transition hover:border-slate-400 hover:text-slate-200"
        >
          {hubChrome.addName.en}
        </button>
        {/* Where "Playing as <name>" used to sit. Who is playing is still
            plain from the chips above — the active one is amber and carries
            aria-pressed — and the space is worth more as the way into the
            Dashboard. */}
        <button
          type="button"
          onClick={onOpenDashboard}
          className="ml-auto rounded-full border border-slate-600 bg-[#111a2e] px-4 py-1.5 text-sm font-semibold text-slate-300 transition hover:border-amber-400 hover:text-amber-300"
        >
          {hubChrome.dashboard}
        </button>
      </div>

      {/* Character left, missions right. The split holds from 640px so the
          mission list is never pushed below the fold; the column narrows
          instead of stacking. Desktop is the supported
          surface (PRD §6.1). */}
      <div className="grid gap-6 sm:grid-cols-[210px_1fr] md:grid-cols-[250px_1fr] lg:grid-cols-[300px_1fr]">
        {/* ── Character column ── */}
        <div className="rounded-xl border border-slate-700 bg-[#16213e] p-5 lg:p-6">
          {portraits.length > 0 && (
            <div className="mb-3 flex items-end justify-center">
              {portraits.map((file, index) => (
                <img
                  key={file}
                  src={portraitSrc(file)}
                  alt=""
                  aria-hidden="true"
                  className={`w-full max-w-[280px] object-contain ${index > 0 ? '-ml-6' : ''}`}
                />
              ))}
            </div>
          )}
          <span
            className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white ${
              guide.character === 'Vivienne' ? 'bg-rose-700' : 'bg-purple-700'
            }`}
          >
            {guide.character}
          </span>
          <p className="mt-3 leading-relaxed text-slate-200">{guide.line.en}</p>
          <button
            type="button"
            onClick={() => setShowGerman(prev => !prev)}
            aria-expanded={showGerman}
            className="mt-3 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
          >
            {showGerman ? 'Auf Deutsch ausblenden' : 'Auf Deutsch zeigen'}
          </button>
          {showGerman && (
            <p className="mt-2 text-sm italic leading-relaxed text-slate-400">{guide.line.de}</p>
          )}
        </div>

        {/* ── Mission list, fixed order ── */}
        <div className="flex flex-col gap-3">
          {missions.map(mission => {
            const state = getMissionState(mission.id, orderedIds, progressByMission)
            const blurb = missionBlurbs[mission.id]
            const open = state === 'open' || state === 'in-progress'
            return (
              <div
                key={mission.id}
                className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-4 ${
                  open
                    ? 'border-amber-400 bg-[#1b1a10] shadow-[0_0_0_1px_rgba(251,191,36,0.28)]'
                    : 'border-slate-700 bg-[#16213e]'
                }`}
              >
                <div>
                  {state === 'done' && (
                    <span className="mb-1.5 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-emerald-400">
                      {hubChrome.done}
                    </span>
                  )}
                  {state === 'in-progress' && (
                    <span className="mb-1.5 inline-block rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-cyan-300">
                      {hubChrome.inProgress}
                    </span>
                  )}
                  <p className={`text-base font-bold ${open ? 'text-amber-300' : 'text-slate-200'}`}>
                    {missionLabel(mission.title)} — {missionName(mission.title)}
                  </p>
                  {blurb && <p className="mt-1 text-sm text-slate-400">{blurb.en}</p>}
                  <p className="mt-1 text-xs italic text-slate-500">
                    {missionLabel(mission.titleDe)} — {missionName(mission.titleDe)}
                    {blurb ? ` · ${blurb.de}` : ''}
                  </p>
                </div>
                {state === 'locked' ? (
                  <span
                    aria-disabled="true"
                    className={`${ACTION_BOX} cursor-not-allowed border border-slate-700 bg-slate-800/60 uppercase tracking-wide text-slate-500`}
                  >
                    {hubChrome.locked}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartMission(mission.id)}
                    className={`${ACTION_BOX} bg-amber-500 text-slate-950 transition hover:bg-amber-400`}
                  >
                    {state === 'done'
                      ? hubChrome.playAgain
                      : state === 'in-progress'
                        ? hubChrome.continueLabel
                        : hubChrome.start}
                  </button>
                )}
              </div>
            )
          })}

          {/* Rows with no data file yet — visible, locked, condition named. */}
          {plannedRows.map(row => {
            const comingSoon = row.id === 'mission-3' && missionThreeOpen
            return (
              <div
                key={row.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-700 bg-[#16213e] px-5 py-4 opacity-60"
              >
                <div>
                  <p className="text-base font-bold text-slate-200">
                    {row.label}
                    {row.title.en ? ` — ${row.title.en}` : ''}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {comingSoon ? missionThreeComingSoon.en : row.condition.en}
                  </p>
                  <p className="mt-1 text-xs italic text-slate-500">
                    {row.title.de}
                    {' · '}
                    {comingSoon ? missionThreeComingSoon.de : row.condition.de}
                  </p>
                </div>
                <span
                  aria-disabled="true"
                  className={`${ACTION_BOX} cursor-not-allowed border border-slate-700 bg-slate-800/60 uppercase tracking-wide text-slate-500`}
                >
                  {comingSoon ? 'Soon' : hubChrome.locked}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
