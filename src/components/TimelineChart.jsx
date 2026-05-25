import { useT } from '../i18n/LangProvider.jsx'

/**
 * Bauhaus-Balkenchart für das Artikelvolumen pro Tag.
 * Robust gegenüber wenigen Datenpunkten — zeigt einfach nichts an, wenn leer.
 */
export default function TimelineChart({ data }) {
  const t = useT()
  if (!data?.length) return null

  const W = 100
  const H = 22
  const max = Math.max(...data.map((p) => p.value), 1)
  const barWidth = W / data.length
  const gap = 0.6

  // Datum als kurzes Label (z. B. "24.5.").
  const labelOf = (d) => {
    if (!(d instanceof Date) || isNaN(d)) return ''
    return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.`
  }

  return (
    <section className="border-[1.5px] border-ink bg-paper p-5">
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <div className="font-mono text-[11px] tracking-[1.6px] uppercase text-muted">
          {t.timelineTitle}
        </div>
        <div className="font-mono text-[10px] tracking-[0.8px] text-muted-2">
          {t.timelineSubtitle}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H + 6}`}
        preserveAspectRatio="none"
        className="block w-full h-[120px]"
        aria-hidden="true"
      >
        {data.map((p, i) => {
          const h = (p.value / max) * H
          const x = i * barWidth
          return (
            <rect
              key={i}
              x={x + gap / 2}
              y={H - h}
              width={barWidth - gap}
              height={h}
              fill="var(--blue)"
            />
          )
        })}
        {/* Bauhaus-Baseline */}
        <line x1="0" x2={W} y1={H} y2={H} stroke="var(--ink)" strokeWidth="0.4" />
      </svg>

      {/* Datumslabels — nur erstes, mittleres und letztes */}
      <div className="flex justify-between mt-2 font-mono text-[10px] tracking-[0.6px] text-muted-2">
        <span>{labelOf(data[0]?.date)}</span>
        <span>{labelOf(data[Math.floor(data.length / 2)]?.date)}</span>
        <span>{labelOf(data[data.length - 1]?.date)}</span>
      </div>
    </section>
  )
}
