interface GrammarPanelProps {
  introText: string
  introTextDe: string
  ruleSummary: string
  ruleSummaryDe: string
  examples: { en: string; de: string }[]
  proceedLabel: string
  onProceed: () => void
}

export default function GrammarPanel({
  introText,
  introTextDe,
  ruleSummary,
  ruleSummaryDe,
  examples,
  proceedLabel,
  onProceed,
}: GrammarPanelProps) {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-amber-700 bg-[#16213e] p-8">
      <p className="mb-1 text-slate-300">{introText}</p>
      <p className="mb-4 text-sm italic text-slate-500">{introTextDe}</p>
      <div className="mb-6 rounded-lg border border-amber-600 bg-[#1a1a2e] p-4">
        <p className="mb-1 whitespace-pre-wrap font-mono text-amber-300">
          {ruleSummary}
        </p>
        <p className="mb-3 whitespace-pre-wrap text-sm italic text-slate-500">
          {ruleSummaryDe}
        </p>
        <ul className="space-y-1">
          {examples.map((ex, i) => (
            <li key={i} className="text-sm">
              <span className="font-semibold text-white">{ex.en}</span>
              <span className="ml-2 text-slate-400">— {ex.de}</span>
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={onProceed}
        className="rounded-lg bg-amber-600 px-6 py-3 font-semibold text-white hover:bg-amber-500"
      >
        {proceedLabel}
      </button>
    </div>
  )
}
