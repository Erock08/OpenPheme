import { useRef } from 'react'
import { useT } from '../i18n/LangProvider.jsx'
import { TOPIC_IDS, TOPIC_QUERIES } from '../data/topics.js'
import { prefetchArticles } from '../services/gdelt.js'

export default function TopicChips({ onPick }) {
  const t = useT()
  // Welche Topics schon einmal geprefetcht wurden — verhindert Mehrfach-Calls
  // bei wiederholtem Hover.
  const prefetched = useRef(new Set())

  function handleHover(topicId) {
    if (prefetched.current.has(topicId)) return
    const preset = TOPIC_QUERIES[topicId]
    if (!preset) return
    prefetched.current.add(topicId)
    // Fire-and-forget — wenn der Nutzer klickt, ist der Cache warm.
    prefetchArticles({ query: preset.q, sort: 'DateDesc' })
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      {TOPIC_IDS.map((id) => (
        <button
          key={id}
          onClick={() => onPick(id)}
          onMouseEnter={() => handleHover(id)}
          onFocus={() => handleHover(id)}
          className="pheme-chip px-4 py-2.5 bg-transparent border-[1.5px] border-ink font-sans text-[14px] font-medium text-ink tracking-[0.2px] cursor-pointer hover:bg-ink hover:text-paper"
        >
          {t.topics[id] || id}
        </button>
      ))}
    </div>
  )
}
