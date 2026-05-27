import { useEffect } from 'react'
import { TOPIC_QUERIES } from '../data/topics.js'
import { prefetchArticles } from '../services/gdelt.js'

/**
 * Wartet, bis der Browser idle ist, und prefetcht dann nach und nach
 * die Topic-Queries — sehr langsam, um GDELTs Rate-Limit zu respektieren
 * (1 Request alle 5 Sekunden).
 *
 * Damit die App nicht 8 Topics auf einmal anfeuert, ziehen wir nur
 * vier vor und lassen 6 Sekunden zwischen den Calls. Die restlichen
 * Topics werden bei Hover prefetcht (siehe TopicChips).
 */
const PREFETCH_TOPICS = ['climate', 'technology', 'politics', 'economy']
const DELAY_MS = 6000 // > GDELT-Rate-Limit von 5 s

export function useIdlePrefetchTopics() {
  useEffect(() => {
    let cancelled = false

    function scheduleNext(index) {
      if (cancelled || index >= PREFETCH_TOPICS.length) return
      const idleCb = window.requestIdleCallback || ((cb) => setTimeout(cb, 200))
      idleCb(() => {
        if (cancelled) return
        const query = TOPIC_QUERIES[PREFETCH_TOPICS[index]]
        prefetchArticles({ query, sort: 'DateDesc' })
        setTimeout(() => scheduleNext(index + 1), DELAY_MS)
      })
    }

    // 3 s Initial-Delay — Hero und LCP zuerst rendern lassen.
    const startTimer = setTimeout(() => scheduleNext(0), 3000)

    return () => {
      cancelled = true
      clearTimeout(startTimer)
    }
  }, [])
}
