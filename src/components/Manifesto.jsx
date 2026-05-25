// Drei-Spalten-Manifest unter dem Hero — fixiert die Markenwerte.
const CELLS = [
  {
    n: '01',
    title: 'Kein Algorithmus',
    body: 'Keine Personalisierung, keine Engagement-Schleifen. Du stellst eine Frage, der Index liefert die Antwort.',
    accent: 'blue',
  },
  {
    n: '02',
    title: 'Keine Werbung',
    body: 'OpenPheme läuft auf der öffentlichen GDELT-API. Es gibt nichts zu verkaufen — und nichts ist käuflich.',
    accent: 'red',
  },
  {
    n: '03',
    title: 'Kein Geheimnis',
    body: 'Jede Anfrage, jeder Filter und jede Zeile Quellcode liegt offen auf GitHub.',
    accent: 'yellow',
  },
]

export default function Manifesto() {
  return (
    <section className="mx-auto max-w-[1440px] mt-[60px] mb-20 px-7 grid grid-cols-1 md:grid-cols-3 border-y-[1.5px] border-ink">
      {CELLS.map((c, i) => (
        <Cell key={c.n} {...c} last={i === CELLS.length - 1} />
      ))}
    </section>
  )
}

function Cell({ n, title, body, accent, last }) {
  const bgClass = { blue: 'bg-blue', red: 'bg-red', yellow: 'bg-yellow' }[accent]
  const fgClass = accent === 'yellow' ? 'text-ink' : 'text-white'
  return (
    <div
      className={`relative min-h-[240px] flex flex-col p-[36px_32px_32px] ${
        last ? '' : 'md:border-r-[1.5px] md:border-ink border-b-[1.5px] md:border-b-0 border-ink'
      }`}
    >
      <div
        className={`absolute top-0 right-0 w-14 h-14 flex items-center justify-center font-mono text-[13px] font-semibold tracking-[0.5px] border-l-[1.5px] border-b-[1.5px] border-ink ${bgClass} ${fgClass}`}
      >
        {n}
      </div>
      <h3 className="font-serif text-[38px] leading-none tracking-[-0.6px] text-ink m-0">
        {title}
      </h3>
      <p className="mt-3.5 text-[15px] leading-[1.55] text-ink-2 max-w-[340px] m-0">
        {body}
      </p>
    </div>
  )
}
