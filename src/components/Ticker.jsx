// Live-Ticker mit horizontalem Lauftext (CSS-Animation in index.css).
const TRENDING = [
  'EU-Klimaabkommen',
  'Tokio-Robotik-Gipfel',
  'Atlantik-Hurrikan-Saison',
  'Open-Source-KI-Politik',
  'Brasilien-Stichwahl',
  'Berlin-Tech-Summit',
]

export default function Ticker() {
  // Liste verdoppeln, damit die Animation nahtlos durchläuft.
  const items = [...TRENDING, ...TRENDING]
  return (
    <section className="mt-7 bg-ink text-paper border-y-[1.5px] border-ink overflow-hidden">
      <div className="flex items-center gap-7 px-7 py-4 font-mono text-[13px] tracking-[0.6px] uppercase whitespace-nowrap">
        <span className="px-2.5 py-1 bg-red text-white font-semibold tracking-[2px] shrink-0">
          live
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="pheme-marquee-track flex gap-8 w-max">
            {items.map((t, i) => (
              <span key={i} className="inline-flex items-center gap-2.5 text-paper">
                <span className="text-yellow">{String((i % TRENDING.length) + 1).padStart(2, '0')}</span>
                {t}
              </span>
            ))}
            <span className="text-paper/40">· live aus gdelt ·</span>
          </div>
        </div>
      </div>
    </section>
  )
}
