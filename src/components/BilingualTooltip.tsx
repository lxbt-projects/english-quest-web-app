import { useEffect, useRef, useState } from 'react'

interface BilingualTooltipProps {
  germanText: string
}

export default function BilingualTooltip({ germanText }: BilingualTooltipProps) {
  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  return (
    <div ref={wrapperRef} className="relative inline-flex">
      <button
        type="button"
        aria-label="Show German translation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(prev => !prev)}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cyan-500/70 bg-cyan-500/10 text-sm font-bold text-cyan-300 transition hover:bg-cyan-500/20"
      >
        i
      </button>

      {isOpen && (
        <div className="absolute right-0 top-9 z-20 w-72 rounded-xl border border-slate-600 bg-[#0f1a33] p-3 text-left shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">Deutsch</p>
          <p className="mt-1 text-sm italic text-slate-200">{germanText}</p>
        </div>
      )}
    </div>
  )
}
