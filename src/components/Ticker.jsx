import { useT } from '../i18n/LangProvider.jsx'

// Live-Ticker mit Endlos-Lauftext.
// Inhalte sind statisch; in einer späteren Iteration könnten sie
// aus den GDELT-Top-Themen gezogen werden.
const TRENDING = [
  'EU-Climate Accord',
  'Tokyo Robotics Summit',
  'Atlantic Hurricane Season',
  'Open-Source AI Policy',
  'Brazil Election Runoff',
  'Berlin Tech Summit',
]

export default function Ticker() {
  const t = useT()
  const items = [...TRENDING, ...TRENDING]
  return (
    <section className="mt-7 bg-panel text-panel-fg border-y-[1.5px] border-ink overflow-hidden">
      <div className="flex items-center gap-7 px-7 py-4 font-mono text-[13px] tracking-[0.6px] uppercase whitespace-nowrap">
        <span className="px-2.5 py-1 bg-red text-white font-semibold tracking-[2px] shrink-0">
          {t.now}
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="pheme-marquee-track flex gap-8 w-max">
            {items.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2.5 text-panel-fg">
                <span className="text-yellow">{String((i % TRENDING.length) + 1).padStart(2,'0')}</span>
                {item}
              </span>
            ))}
            <span className="text-panel-fg/40">· live from gdelt ·</span>
          </div>
        </div>
      </div>
    </section>
  )
}
