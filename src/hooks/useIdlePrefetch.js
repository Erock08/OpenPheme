import { useEffect } from 'react'
import { TOPIC_QUERIES } from '../data/topics.js'
import { prefetchArticles } from '../services/gdelt.js'

/**
 * Wartet, bis der Browser idle ist, und prefetcht dann alle Topic-Queries
 * der Reihe nach. Dadurch sind alle Themen-Klicks ab ein paar Sekunden nach
 * App-Start sofort verfügbar.
 *
 * Wird mit kleinen Pausen ausgeführt, damit die GDELT-API nicht
 * gleichzeitig 8 Anfragen bekommt.
 */
export function useIdlePrefetchTopics() {
  useEffect(() => {
    const ids = Object.keys(TOPIC_QUERIES)
    let cancelled = false

    function scheduleNext(index) {
      if (cancelled || index >= ids.length) return
      const idleCb = window.requestIdleCallback || ((cb) => setTimeout(cb, 200))
      idleCb(() => {
        if (cancelled) return
        const query = TOPIC_QUERIES[ids[index]]
        // Fire-and-forget — Cache wird gefüllt, Fehler ignoriert.
        prefetchArticles({ query, sort: 'DateDesc' })
        // Kleine Pause zwischen den Calls, damit wir GDELT nicht überschwemmen.
        setTimeout(() => scheduleNext(index + 1), 600)
      })
    }

    // Mit einem leichten Initial-Delay starten, damit der Hero zuerst rendert.
    const startTimer = setTimeout(() => scheduleNext(0), 1500)

    return () => {
      cancelled = true
      clearTimeout(startTimer)
    }
  }, [])
}
