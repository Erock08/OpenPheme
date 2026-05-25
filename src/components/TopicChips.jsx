import { useT } from '../i18n/LangProvider.jsx'

// Topic-IDs werden auf die Hash-Routen `#/topic/<id>` abgebildet.
export const TOPIC_IDS = [
  'politics', 'technology', 'climate', 'economy',
  'health', 'science', 'culture', 'conflict',
]

export default function TopicChips({ onPick }) {
  const t = useT()
  return (
    <div className="flex flex-wrap gap-2.5">
      {TOPIC_IDS.map((id) => (
        <button
          key={id}
          onClick={() => onPick(id)}
          className="pheme-chip px-4 py-2.5 bg-transparent border-[1.5px] border-ink font-sans text-[14px] font-medium text-ink tracking-[0.2px] cursor-pointer hover:bg-ink hover:text-paper"
        >
          {t.topics[id] || id}
        </button>
      ))}
    </div>
  )
}
