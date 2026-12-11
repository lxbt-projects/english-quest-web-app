import { useState } from 'react'
import type { Profile } from '../progress/types'
import { welcomeCopy } from '../data/hubCopy'
import {
  welcomeLandscapeSrc,
  welcomeLandscapeSrcSet,
  welcomePortraitSrc,
  welcomeSizes,
} from '../data/welcomeBackground'

interface WelcomeProps {
  /** Names already on this machine. Empty on a child's very first entry. */
  profiles: Profile[]
  onPickProfile: (profileId: string) => void
  onCreateProfile: (name: string) => void
}

/**
 * First-entry surface (rule/nav-three-surfaces). A returning child picks their
 * name from the list instead of retyping it, so "Kid A" and "Kdi A" can never
 * become two children. Typing only happens behind "Someone new".
 *
 * Full-bleed since 24 Nov 2026: the artwork is the screen, not a picture
 * inside a card, so Welcome renders its own title and the app shell drops its
 * header and padding for this one surface.
 */
export default function Welcome({ profiles, onPickProfile, onCreateProfile }: WelcomeProps) {
  const [showGerman, setShowGerman] = useState(false)
  const [typing, setTyping] = useState(profiles.length === 0)
  const [name, setName] = useState('')
  // A filename that does not match the shipped pack must not leave a broken
  // image over the copy: drop the <picture> and let the gradient carry it.
  const [artFailed, setArtFailed] = useState(false)

  const trimmed = name.trim()

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (trimmed.length === 0) return
    onCreateProfile(trimmed)
  }

  return (
    <section className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-y-auto bg-[#101026] px-5 py-12">
      {/* ── The artwork ──────────────────────────────────────────────────── */}
      {!artFailed && (
        <picture aria-hidden="true">
          {/* Portrait first, or a vertical tablet gets the landscape crop. */}
          <source media="(orientation: portrait)" srcSet={welcomePortraitSrc} type="image/webp" />
          <img
            src={welcomeLandscapeSrc}
            srcSet={welcomeLandscapeSrcSet}
            sizes={welcomeSizes}
            alt=""
            // The artwork is the screen; it should not arrive after the copy.
            fetchPriority="high"
            decoding="async"
            onError={() => setArtFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
          />
        </picture>
      )}

      {/* Legibility scrim. Both compositions keep a dark, near-flat centre for
          exactly this copy, so a full wash would only dull the lantern, the
          books and the door. This pools a little darkness where the text sits
          and fades to nothing over the framing art — `cover` crops differently
          on every tablet, and the frame can drift inwards. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 48%, rgba(16,16,38,0.72) 0%, rgba(16,16,38,0.52) 55%, rgba(16,16,38,0.10) 85%, rgba(16,16,38,0) 100%)',
        }}
      />

      {/* ── The content ──────────────────────────────────────────────────── */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center animate-fade-in-up">
        <h1 className="text-balance text-4xl font-bold tracking-wide text-amber-400 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
          Meriwood Academy
        </h1>
        {/* Flourish under the title, in-system: an amber rule, not a new font. */}
        <span
          aria-hidden="true"
          className="mt-3 h-px w-40 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent sm:w-56"
        />

        <span className="mt-7 inline-flex rounded-full bg-purple-700 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
          Director Magnus Vale
        </span>

        {profiles.length === 0 ? (
          <>
            {welcomeCopy.speech.en.split('\n').map(line => (
              <p
                key={line}
                className="mt-4 text-pretty text-base leading-relaxed text-slate-100 sm:text-lg"
              >
                {line}
              </p>
            ))}
            <button
              type="button"
              onClick={() => setShowGerman(prev => !prev)}
              aria-expanded={showGerman}
              className="mt-4 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
            >
              {showGerman ? 'Auf Deutsch ausblenden' : 'Auf Deutsch zeigen'}
            </button>
            {showGerman && (
              <p className="mt-3 text-pretty whitespace-pre-line text-sm italic leading-relaxed text-slate-300 sm:text-base">
                {welcomeCopy.speech.de}
              </p>
            )}
          </>
        ) : (
          <>
            <h2 className="mt-5 text-balance text-2xl font-bold leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-3xl">
              {welcomeCopy.returning.en}
            </h2>
            <p className="mt-1.5 text-pretty text-base italic text-slate-300 sm:text-lg">
              {welcomeCopy.returning.de}
            </p>
          </>
        )}

        {/* Returning children pick; only "Someone new" types.
            Stacked by default — a vertical tablet keeps one button per row —
            and side by side only where there is real horizontal room. */}
        {profiles.length > 0 && !typing && (
          /* Standard-size buttons, centred — stacked in portrait, side by side
             where there is room. `items-center` and not `items-stretch`: a
             name button has no reason to span the viewport. */
          <div className="mt-8 flex flex-col items-center gap-3 sm:landscape:flex-row sm:landscape:flex-wrap sm:landscape:justify-center">
            {profiles.map(profile => (
              <button
                key={profile.id}
                type="button"
                onClick={() => onPickProfile(profile.id)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-[#111a2e] py-2 pl-2 pr-5 text-base font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-200"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-500 text-sm font-bold text-slate-950">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
                {profile.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setTyping(true)}
              className="rounded-full border border-dashed border-slate-600 px-5 py-2 text-base font-semibold text-slate-400 transition hover:border-slate-400 hover:text-slate-200"
            >
              + {welcomeCopy.someoneNew.en}
            </button>
          </div>
        )}

        {typing && (
          <form onSubmit={submit} className="mt-8 w-full max-w-md">
            <label htmlFor="profile-name" className="block text-sm font-semibold text-slate-200">
              {welcomeCopy.nameLabel.en}
              <span className="ml-2 font-normal italic text-slate-400">
                {welcomeCopy.nameLabel.de}
              </span>
            </label>
            <div className="mt-3 flex flex-col items-center gap-3 sm:landscape:flex-row">
              <input
                id="profile-name"
                value={name}
                onChange={event => setName(event.target.value)}
                autoFocus
                maxLength={24}
                className="w-56 rounded-lg border-2 border-amber-500 bg-[#0b1020]/90 px-4 py-2.5 text-lg text-white outline-none focus:border-amber-300"
              />
              <button
                type="submit"
                disabled={trimmed.length === 0}
                className="rounded-lg bg-amber-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {welcomeCopy.enterButton.en}
              </button>
            </div>
            <p className="mt-2 text-sm italic text-slate-400">{welcomeCopy.enterButton.de}</p>
            {profiles.length > 0 && (
              <button
                type="button"
                onClick={() => setTyping(false)}
                className="mt-4 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                Back
              </button>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
