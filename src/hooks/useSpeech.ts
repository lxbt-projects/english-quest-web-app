/**
 * Reading a passage aloud, through the browser's own speech synthesis.
 *
 * No recorded audio files: the five missions hold thousands of words of
 * narration, and a recording would have to be re-cut every time the author edits a
 * sentence. The voice is whatever the device already has.
 *
 * The product document put sound out of scope for the first release.
 * That was reversed on 20 Nov 2026: the comprehension exercises ask what the
 * child heard, and with no way to hear it they were a reading test. See the
 * decision row in README.md.
 */
import { useCallback, useEffect, useRef, useState } from 'react'

/** True when this browser can speak at all. Checked once, at module level. */
export const speechAvailable =
  typeof window !== 'undefined' && 'speechSynthesis' in window

/** How long to stay silent after a chunk, in milliseconds. */
const PAUSE = {
  /** Between two lines of the same paragraph. */
  line: 320,
  /** When the speaker changes — one person stops, another answers. */
  speaker: 520,
  /** At a blank line: a new scene or a new beat. */
  paragraph: 750,
}

/**
 * Lines that belong to the app rather than to the story, and would be read
 * out as if they were part of the scene.
 *
 * "Vocabulary Pack C: People and Things." is a heading for the exercise that
 * follows, and the Listen prompt is an instruction about the button the child
 * just pressed.
 */
const CHROME = [/^vocabulary pack\b/i, /press listen/i]

/** One spoken chunk and the silence that follows it. */
export interface SpeechChunk {
  text: string
  pauseAfter: number
}

function clean(line: string): string {
  return line
    .replace(/\*\([^)]*\)\*/g, '')   // stage directions: *(Voice — quiet)*
    .replace(/\*/g, '')              // any stray emphasis markers
    .replace(/[─—–-]{3,}/g, '')      // the horizontal rules between scenes
    .replace(/\s{2,}/g, ' ')
    .trim()
}

/** Whether a line is someone speaking, so a change of speaker can be heard. */
function isSpeech(line: string): boolean {
  return /["„]/.test(line)
}

/**
 * Break story prose into chunks to speak one after another.
 *
 * Handing the whole passage to the synthesiser as one string is what made it
 * sound like a machine: it runs five lines of dialogue together at one pace,
 * with no gap where a person would breathe or where the speaker changes.
 * One utterance per line, with a measured silence between them, is most of
 * the difference.
 */
export function speakableChunks(text: string): SpeechChunk[] {
  const lines = text.split('\n')
  const chunks: SpeechChunk[] = []
  let blankBefore = false

  for (const raw of lines) {
    const line = clean(raw)
    if (!line) {
      blankBefore = true
      continue
    }
    if (CHROME.some(pattern => pattern.test(line))) continue

    if (blankBefore && chunks.length > 0) {
      chunks[chunks.length - 1].pauseAfter = PAUSE.paragraph
    }
    blankBefore = false

    const previous = chunks[chunks.length - 1]
    if (previous && previous.pauseAfter === PAUSE.line) {
      // A reply after a line of speech, or speech after narration: the gap
      // is what tells the child two different people are talking.
      const speakerChanged = isSpeech(previous.text) !== isSpeech(line)
      if (speakerChanged || (isSpeech(previous.text) && isSpeech(line))) {
        previous.pauseAfter = PAUSE.speaker
      }
    }

    chunks.push({ text: line, pauseAfter: PAUSE.line })
  }

  if (chunks.length > 0) chunks[chunks.length - 1].pauseAfter = 0
  return chunks
}

/** Kept for the plain-text case (and the tests): everything, no pauses. */
export function speakableText(text: string): string {
  return speakableChunks(text)
    .map(chunk => chunk.text)
    .join(' ')
}

/**
 * Speak `text` on demand. Returns whether it is speaking now, and a toggle.
 *
 * Cancels on unmount and whenever `text` changes — without that the voice
 * follows the child out of the panel and keeps narrating the previous scene
 * over the exercise they are now trying to answer.
 */
export function useSpeech(text: string) {
  const [speaking, setSpeaking] = useState(false)
  // A run is identified by an object, not a boolean: a chunk's `onend` and a
  // pending pause can both fire after the child has pressed Stop or left the
  // panel, and comparing against the current run is what stops them
  // restarting a reading that is over.
  const run = useRef<object | null>(null)

  const stop = useCallback(() => {
    run.current = null
    if (speechAvailable) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  useEffect(() => stop, [text, stop])

  const toggle = useCallback(() => {
    if (!speechAvailable) return
    if (run.current) {
      stop()
      return
    }
    const chunks = speakableChunks(text)
    if (chunks.length === 0) return

    const token = {}
    run.current = token
    setSpeaking(true)

    const speakFrom = (index: number) => {
      if (run.current !== token) return
      if (index >= chunks.length) {
        run.current = null
        setSpeaking(false)
        return
      }
      const chunk = chunks[index]
      const utterance = new SpeechSynthesisUtterance(chunk.text)
      utterance.lang = 'en-GB'
      utterance.rate = 0.9 // a shade slower than default: these are learners
      utterance.onend = () => {
        if (run.current !== token) return
        window.setTimeout(() => speakFrom(index + 1), chunk.pauseAfter)
      }
      utterance.onerror = () => {
        if (run.current === token) stop()
      }
      window.speechSynthesis.speak(utterance)
    }

    speakFrom(0)
  }, [text, stop])

  return { speaking, toggle, available: speechAvailable }
}
