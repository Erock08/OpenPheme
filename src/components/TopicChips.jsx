// Vorgeschlagene Themen — landen direkt als Suchanfrage in der Eingabe.
const TOPICS = [
  { id: 'politik', label: 'Politik', query: 'politik' },
  { id: 'tech', label: 'Technologie', query: 'technologie' },
  { id: 'klima', label: 'Klima', query: 'klima' },
  { id: 'wirtschaft', label: 'Wirtschaft', query: 'wirtschaft' },
  { id: 'gesundheit', label: 'Gesundheit', query: 'gesundheit' },
  { id: 'wissenschaft', label: 'Wissenschaft', query: 'wissenschaft' },
  { id: 'kultur', label: 'Kultur', query: 'kultur' },
  { id: 'konflikt', label: 'Konflikt', query: 'konflikt' },
]

export default function TopicChips({ onPick }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {TOPICS.map((t) => (
        <button
          key={t.id}
          onClick={() => onPick(t.query)}
          className="pheme-chip px-4 py-2.5 bg-transparent border-[1.5px] border-ink font-sans text-[14px] font-medium text-ink tracking-[0.2px] cursor-pointer hover:bg-ink hover:text-paper"
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
