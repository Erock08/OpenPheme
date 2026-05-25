import { useT } from '../i18n/LangProvider.jsx'

/**
 * Aggregierter Tonalitäts-Badge über der Trefferliste.
 * Wird nur gerendert, wenn der GDELT-Tonechart einen Wert geliefert hat.
 */
export default function ToneBadge({ summary }) {
  const t = useT()
  if (!summary) return null

  const map = {
    positive: { label: t.toneBadgePos, color: 'text-pos', glyph: '▲' },
    neutral: { label: t.toneBadgeNeu, color: 'text-neu', glyph: '■' },
    negative: { label: t.toneBadgeNeg, color: 'text-neg', glyph: '▼' },
  }
  const m = map[summary.sentiment] || map.neutral

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 border-[1.5px] border-ink bg-paper">
      <span className={`text-[10px] leading-none ${m.color}`}>{m.glyph}</span>
      <span className={`font-mono text-[11px] tracking-[0.8px] uppercase ${m.color}`}>
        {m.label}
      </span>
      <span className="font-mono text-[10px] tracking-[0.6px] text-muted-2">
        Ø {summary.average > 0 ? '+' : ''}
        {summary.average.toFixed(2)}
      </span>
    </div>
  )
}
