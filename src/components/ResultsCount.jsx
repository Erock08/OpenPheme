// Anzeige der Treffer-Anzahl direkt unter der Suchleiste,
// z. B. "247 Artikel gefunden für: Ukraine".
export default function ResultsCount({ count, query }) {
  return (
    <div className="flex items-baseline justify-between gap-5 flex-wrap">
      <h2 className="font-serif text-[36px] sm:text-[48px] leading-none tracking-[-0.8px] text-ink m-0">
        {count} {count === 1 ? 'Artikel' : 'Artikel'} gefunden für:{' '}
        <em className="italic text-blue">„{query}"</em>
      </h2>
    </div>
  )
}
