// Vorschläge für alternative Suchen — werden als Chips angeboten.
const SUGGESTIONS = ['Klima', 'Wahlen', 'KI', 'Berlin']

// Leerer Zustand mit „Off-Air"-Bauhaus-Illustration (Radio mit ausgefallenem Signal).
export default function EmptyState({ query, onTry }) {
  return (
    <div className="mx-auto max-w-[1100px] px-7 pt-[60px] pb-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div>
        <div className="font-mono text-[11px] tracking-[2px] uppercase text-red mb-4">
          0 / keine Treffer
        </div>
        <h2 className="font-serif text-[48px] sm:text-[72px] leading-[0.95] tracking-[-1.5px] text-ink m-0">
          Keine Artikel<br />
          gefunden für{' '}
          <em className="italic text-blue">„{query}"</em>.
        </h2>
        <p className="mt-5 text-[17px] leading-[1.55] text-ink-2 max-w-[480px]">
          Pheme, die Göttin der Nachrichten, schweigt. Versuche einen anderen
          Suchbegriff oder wähle einen unserer Vorschläge.
        </p>

        <div className="flex flex-wrap gap-2.5 mt-6">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onTry(s)}
              className="pheme-chip px-4 py-2.5 border-[1.5px] border-ink font-sans text-[14px] font-medium bg-paper shadow-bauhaus-sm cursor-pointer"
            >
              „{s}" probieren
            </button>
          ))}
        </div>
      </div>

      {/* „Kein Signal"-Bauhaus-Illustration: stilisiertes Radio-Zifferblatt */}
      <div className="flex justify-center">
        <svg viewBox="0 0 380 380" className="w-full max-w-[420px]" aria-hidden="true">
          <rect x="20" y="20" width="340" height="340" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="190" cy="180" r="110" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="190" cy="180" r="80" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
          <g style={{ transformOrigin: '190px 180px', transform: 'rotate(-32deg)' }}>
            <line x1="190" y1="180" x2="190" y2="100" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="190" cy="180" r="6" fill="var(--ink)" />
          </g>
          <line x1="120" y1="110" x2="260" y2="250" stroke="var(--red)" strokeWidth="6" />
          <rect x="60" y="60" width="40" height="40" fill="var(--blue)" />
          <circle cx="310" cy="80" r="18" fill="var(--ink)" />
          <line x1="40" y1="320" x2="340" y2="320" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="2 6" />
          <text x="190" y="350" textAnchor="middle" fontFamily="JetBrains Mono, monospace"
            fontSize="11" fill="var(--ink)" letterSpacing="2">
            KEIN·SIGNAL·KEIN·SIGNAL
          </text>
        </svg>
      </div>
    </div>
  )
}
