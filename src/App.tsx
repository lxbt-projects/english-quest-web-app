import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import MissionFlow, { type SegmentEvent } from './components/MissionFlow'
import Hub from './components/Hub'
import Welcome from './components/Welcome'
import Dashboard from './components/Dashboard'
import mission1 from './data/mission-1'
import mission2 from './data/mission-2'
import mission3 from './data/mission-3'
import mission4 from './data/mission-4'
import mission5 from './data/mission-5'
import mission6 from './data/mission-6'
import type { Mission } from './types/mission'
import type { MissionResumeState } from './hooks/useMissionFlow'
import { useProgress } from './progress/useProgress'
import { canEnterMission } from './progress/missionState'
import { buildItemIndex } from './progress/deriveProgress'

// Dev-only: tree-shaken from production builds by Vite
const DevExercisePreview = import.meta.env.DEV
  ? lazy(() => import('./components/DevExercisePreview'))
  : null

const missions = [mission1, mission2, mission3, mission4, mission5, mission6]

/**
 * What each exercise item belongs to and is worth. The tracker sheet records
 * only the item id, and this is how a saved row becomes a score row again.
 */
const itemIndex = buildItemIndex(missions)

const missionRegistry = missions.reduce<Record<string, Mission>>((registry, mission) => {
  registry[mission.id] = mission
  return registry
}, {})

type Screen = 'welcome' | 'hub' | 'mission' | 'dashboard'

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const devMode = import.meta.env.DEV && params.has('dev')
  const devPhase = Number(params.get('phase') ?? '0')
  const devSegment = Number(params.get('segment') ?? '0')

  const {
    ready,
    profiles,
    activeProfile,
    progressByMission,
    selectProfile,
    addProfile,
    missionProgress,
    save,
    track,
  } = useProgress(itemIndex)

  const [screen, setScreen] = useState<Screen>('hub')
  const [addingProfile, setAddingProfile] = useState(false)
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null)

  const orderedIds = missions.map(mission => mission.id)

  // ── Entering and leaving a mission ────────────────────────────────────────
  // A mission gets its own history entry, so the browser's own Back button
  // returns to the Hub instead of leaving the app.

  const openMission = useCallback(
    (missionId: string) => {
      // A lock that can be walked around is not a lock: check before mounting.
      if (!canEnterMission(missionId, orderedIds, progressByMission)) return
      if (!missionRegistry[missionId]) return

      setActiveMissionId(missionId)
      setScreen('mission')

      const next = new URLSearchParams(window.location.search)
      next.set('mission', missionId)
      window.history.pushState({ mission: missionId }, '', `${window.location.pathname}?${next}`)

      const saved = missionProgress(missionId)
      track({
        missionId,
        phase: '',
        segment: saved.resumeIndex,
        item: '',
        event: saved.completedSegments.length > 0 ? 'resume' : 'start',
        answerGiven: '',
        correct: '',
        points: '',
      })
    },
    [orderedIds, progressByMission, missionProgress, track],
  )

  // The Dashboard gets its own history entry too, for the same reason a
  // mission does: Back should leave the Dashboard, not the app.
  const openDashboard = useCallback(() => {
    setActiveMissionId(null)
    setScreen('dashboard')
    const next = new URLSearchParams(window.location.search)
    next.delete('mission')
    next.set('dashboard', '1')
    window.history.pushState({ dashboard: true }, '', `${window.location.pathname}?${next}`)
  }, [])

  const backToHub = useCallback(() => {
    setActiveMissionId(null)
    setScreen('hub')
    const next = new URLSearchParams(window.location.search)
    next.delete('mission')
    next.delete('dashboard')
    const search = next.toString()
    window.history.pushState({}, '', `${window.location.pathname}${search ? `?${search}` : ''}`)
  }, [])

  // Browser Back: step out of a mission rather than out of the app.
  useEffect(() => {
    function onPopState() {
      const search = new URLSearchParams(window.location.search)
      const requested = search.get('mission')
      if (requested && missionRegistry[requested]) {
        setActiveMissionId(requested)
        setScreen('mission')
      } else {
        setActiveMissionId(null)
        setScreen(search.has('dashboard') ? 'dashboard' : 'hub')
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Every screen change starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [screen, activeMissionId])

  // ?mission=<id> on load — honoured only when that mission is unlocked.
  const [deepLinkHandled, setDeepLinkHandled] = useState(false)
  useEffect(() => {
    if (!ready || deepLinkHandled || !activeProfile) return
    // The dev previewer owns ?mission in development: it renders exercises only,
    // never the scored mission flow, so clearing the address bar here would just
    // make locked missions impossible to review. The gate below still applies to
    // every real entry, and devMode is false in any production build.
    if (devMode) return
    setDeepLinkHandled(true)
    if (params.has('dashboard')) {
      setScreen('dashboard')
      return
    }
    const requested = params.get('mission')
    if (requested && canEnterMission(requested, orderedIds, progressByMission) && missionRegistry[requested]) {
      setActiveMissionId(requested)
      setScreen('mission')
    } else if (requested) {
      // Locked or unknown: land on the Hub and clean the address bar.
      window.history.replaceState({}, '', window.location.pathname)
      setScreen('hub')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, activeProfile, deepLinkHandled])

  // ── Screen selection ──────────────────────────────────────────────────────

  const needsWelcome = ready && (!activeProfile || addingProfile)

  async function handleCreateProfile(name: string) {
    await addProfile(name)
    setAddingProfile(false)
    setScreen('hub')
  }

  async function handlePickProfile(profileId: string) {
    await selectProfile(profileId)
    setAddingProfile(false)
    setScreen('hub')
  }

  /**
   * A finished segment: the row for the sheet and the state for the Hub, sent
   * as one write so the two cannot disagree.
   */
  function handleSegmentComplete(
    missionId: string,
    state: MissionResumeState,
    event: SegmentEvent,
  ) {
    const previous = missionProgress(missionId)
    save(
      {
        missionId,
        phase: event.phase,
        segment: event.segment,
        item: '',
        event: 'segment',
        answerGiven: '',
        correct: '',
        points: event.points,
      },
      {
        id: missionId,
        progress: {
          ...previous,
          resumeIndex: state.resumeIndex,
          completedSegments: state.completedSegments,
          results: state.results,
          earnedPoints: state.results
            .filter(r => !r.isBonus)
            .reduce((sum, r) => sum + r.earnedPoints, 0),
          bonusPoints: state.results
            .filter(r => r.isBonus)
            .reduce((sum, r) => sum + r.earnedPoints, 0),
        },
      },
    )
  }

  function handleMissionComplete(
    missionId: string,
    state: MissionResumeState,
    earned: number,
    bonus: number,
    event: SegmentEvent,
  ) {
    const previous = missionProgress(missionId)
    save(
      {
        missionId,
        phase: event.phase,
        segment: event.segment,
        item: '',
        event: 'complete',
        answerGiven: '',
        correct: '',
        points: earned,
      },
      {
        id: missionId,
        progress: {
          resumeIndex: 0,
          completedSegments: state.completedSegments,
          results: state.results,
          earnedPoints: earned,
          bonusPoints: bonus,
          completedAt: new Date().toISOString(),
          bestPoints: Math.max(previous.bestPoints ?? 0, earned),
        },
      },
    )
  }

  const activeMission = activeMissionId ? missionRegistry[activeMissionId] : null

  // Welcome is the one full-bleed surface: the artwork is the screen, so it
  // renders its own title and skips the app shell's header and padding.
  // `?dev=1` still goes through the shell below, so the preview is unaffected.
  if (needsWelcome && !devMode) {
    return (
      <div className="min-h-svh bg-[#1a1a2e] text-white">
        <Welcome
          profiles={addingProfile ? [] : profiles}
          onPickProfile={handlePickProfile}
          onCreateProfile={handleCreateProfile}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#1a1a2e] px-4 py-12 text-white">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-amber-400">Meriwood Academy</h1>
      </header>

      {devMode && DevExercisePreview ? (
        <Suspense fallback={null}>
          <DevExercisePreview
            mission={missionRegistry[params.get('mission') ?? mission1.id] ?? mission1}
            startPhase={devPhase}
            startSegment={devSegment}
          />
        </Suspense>
      ) : !ready ? (
        <p className="text-center text-slate-500">…</p>
      ) : screen === 'mission' && activeMission && activeProfile ? (
        <MissionFlow
          key={`${activeProfile.id}:${activeMission.id}`}
          mission={activeMission}
          resume={(() => {
            const saved = missionProgress(activeMission.id)
            // A finished mission replays from the start.
            if (saved.completedAt) return undefined
            return {
              resumeIndex: saved.resumeIndex,
              completedSegments: saved.completedSegments,
              results: saved.results ?? [],
            }
          })()}
          onExit={backToHub}
          onSegmentComplete={(state, event) =>
            handleSegmentComplete(activeMission.id, state, event)
          }
          onComplete={(state, earned, bonus, event) =>
            handleMissionComplete(activeMission.id, state, earned, bonus, event)
          }
          track={track}
        />
      ) : screen === 'dashboard' ? (
        <Dashboard missions={missions} profiles={profiles} onBack={backToHub} />
      ) : activeProfile ? (
        <Hub
          missions={missions}
          profiles={profiles}
          activeProfile={activeProfile}
          progressByMission={progressByMission}
          onSelectProfile={handlePickProfile}
          onAddProfile={() => setAddingProfile(true)}
          onStartMission={openMission}
          onOpenDashboard={openDashboard}
        />
      ) : null}
    </div>
  )
}
