import type { MissionProgress, Profile, ProfileProgress, TrackerEvent } from './types'
import { parseTrackerCsv } from './csv'
import { deriveProgress, type ItemIndex } from './deriveProgress'

/**
 * Two files per child, one of them in charge.
 *
 *  - `<id>-<name>.json` **drives the app.** Profile, per-mission state, points
 *    and resume position. Everything the Hub and a mission read comes from
 *    here, so reading is a lookup rather than a reconstruction.
 *  - `<id>-<name>.csv` is an append-only log: one row per event, opens in
 *    Numbers, and the app never reads it during play. It is the record of what
 *    actually happened — including back presses and replayed exercises, which
 *    the state file does not keep — and the thing a lost or damaged state file
 *    can be rebuilt from (`recoverFromLog`).
 *
 * Both are written by a single request so a row cannot arrive without its
 * state. See designs/references/navigation.md, "local mission tracker".
 *
 * Two backends, probed once:
 *  - `server`: a dev-server plugin that writes progress to disk (not part of this repository). A browser
 *    page cannot write into a project folder, so the files exist only while the
 *    app runs locally (npm run dev / npm run preview).
 *  - `local`: browser localStorage, used only when there is no server (e.g. a
 *    static build). A fallback store, not a mirror — when the server is there,
 *    localStorage is not written at all, so the two can never disagree.
 */
export type Backend = 'server' | 'local'

const BASE = '/__tracker'
const LS_PROFILES = 'eq.profiles'
const LS_PROGRESS = 'eq.progress.'
const LS_ACTIVE = 'eq.activeProfile'

let backend: Backend | null = null

async function probe(): Promise<Backend> {
  if (backend) return backend
  try {
    const response = await fetch(`${BASE}/ping`, { method: 'GET' })
    // A dev server running without the tracker plugin answers an unknown GET
    // with the SPA fallback -- index.html, status 200. `response.ok` alone
    // reads that as a tracker, and then every write is POSTed into a 404 and
    // silently dropped: the child plays a whole mission and loses it on
    // reload. Only the tracker's own JSON body proves it is really there.
    const body = response.ok ? await response.json().catch(() => null) : null
    backend = body?.ok === true ? 'server' : 'local'
  } catch {
    backend = 'local'
  }
  return backend
}

export async function getBackend(): Promise<Backend> {
  return probe()
}

// ── localStorage helpers (every access guarded: private windows throw) ────────

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — the session still works, it just will not persist */
  }
}

export function loadActiveProfileId(): string | null {
  return readLocal<string | null>(LS_ACTIVE, null)
}

export function saveActiveProfileId(profileId: string | null): void {
  writeLocal(LS_ACTIVE, profileId)
}

// ── Reading ──────────────────────────────────────────────────────────────────

/** The child list, read from the `profile` block of each state file. */
export async function loadProfiles(): Promise<Profile[]> {
  if ((await probe()) === 'server') {
    try {
      const response = await fetch(`${BASE}/profiles`)
      if (response.ok) return (await response.json()) as Profile[]
    } catch {
      /* fall through to local */
    }
  }
  return readLocal<Profile[]>(LS_PROFILES, [])
}

export async function loadProgress(profile: Profile, items: ItemIndex): Promise<ProfileProgress> {
  const empty: ProfileProgress = { version: 2, profile, missions: {} }

  if ((await probe()) === 'server') {
    try {
      const response = await fetch(`${BASE}/state?profile=${encodeURIComponent(profile.id)}`)
      if (response.ok) {
        const data = (await response.json()) as ProfileProgress | null
        if (data && data.version === 2) return data
      }
      // No usable state file, but the child has a history: rebuild from it
      // rather than starting them over.
      const rebuilt = await recoverFromLog(profile, items)
      if (rebuilt) return rebuilt
    } catch {
      /* fall through to local */
    }
  }
  return readLocal<ProfileProgress>(`${LS_PROGRESS}${profile.id}`, empty)
}

/**
 * A child's state, read and nothing else.
 *
 * `loadProgress` above can *write*: a missing or damaged state file sends it
 * into `recoverFromLog`, which posts a rebuilt one. That is right when a child
 * is about to play, and wrong for the Dashboard, which reads every child in
 * turn and would fire a rebuild for each. Looking at the numbers must not
 * change them.
 *
 * A child with no readable state simply has nothing to show, and says so.
 */
export async function loadProgressReadOnly(profile: Profile): Promise<ProfileProgress | null> {
  if ((await probe()) === 'server') {
    try {
      const response = await fetch(`${BASE}/state?profile=${encodeURIComponent(profile.id)}`)
      if (response.ok) {
        const data = (await response.json()) as ProfileProgress | null
        if (data && data.version === 2) return data
      }
      return null
    } catch {
      /* fall through to local */
    }
  }
  return readLocal<ProfileProgress | null>(`${LS_PROGRESS}${profile.id}`, null)
}

/**
 * Rebuilds a child's state by replaying their log. Only used when the state
 * file is missing or unreadable — this is what makes the log a safety net
 * rather than a nice-to-have.
 */
export async function recoverFromLog(
  profile: Profile,
  items: ItemIndex,
): Promise<ProfileProgress | null> {
  try {
    const response = await fetch(`${BASE}/log?profile=${encodeURIComponent(profile.id)}`)
    if (!response.ok) return null
    const events = parseTrackerCsv(await response.text(), profile.id)
    if (events.length === 0) return null
    const rebuilt = deriveProgress(profile, events, items)
    await fetch(`${BASE}/record`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, state: rebuilt }),
    })
    return rebuilt
  } catch {
    return null
  }
}

// ── Writing ──────────────────────────────────────────────────────────────────

export interface RecordInput {
  profile: Profile
  /** Appended to the sheet. */
  event?: TrackerEvent
  /** Replaces this mission's block in the state file. */
  mission?: { id: string; progress: MissionProgress }
  /** Replaces the whole state file. Used by profile creation and recovery. */
  state?: ProfileProgress
}

/**
 * One request, both files. A missed write must never interrupt a child
 * mid-mission, so failures are swallowed — the log is what gets replayed if
 * the state file falls behind.
 */
export async function record(input: RecordInput): Promise<void> {
  if ((await probe()) !== 'server') {
    const key = `${LS_PROGRESS}${input.profile.id}`
    if (input.state) {
      writeLocal(key, input.state)
    } else if (input.mission) {
      // `mission` replaces one block of the state file. The dev-server plugin
      // does that merge itself, so this branch used to drop it on the floor:
      // localStorage then only ever held what profile creation wrote, and
      // every finished segment was lost on reload. Same merge, done here.
      const current = readLocal<ProfileProgress>(key, {
        version: 2,
        profile: input.profile,
        missions: {},
      })
      writeLocal(key, {
        ...current,
        profile: input.profile,
        missions: { ...current.missions, [input.mission.id]: input.mission.progress },
      })
    }
    return
  }
  try {
    await fetch(`${BASE}/record`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...input,
        event: input.event
          ? { ...input.event, timestamp: input.event.timestamp ?? new Date().toISOString() }
          : undefined,
      }),
    })
  } catch {
    /* local fallback below keeps the session usable */
  }
}

/** Only used by the no-server fallback; with the server the state files hold it. */
export async function saveProfiles(profiles: Profile[]): Promise<void> {
  if ((await probe()) === 'server') return
  writeLocal(LS_PROFILES, profiles)
}
