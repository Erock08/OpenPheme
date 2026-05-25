import { useCallback, useEffect, useRef, useState } from 'react'
import { searchArticles } from '../services/gdelt.js'

/**
 * useGdelt — kapselt Ladezustand, Fehlerzustand und Trefferliste der GDELT-Suche.
 *
 * Wechselt query, sort oder filter, wird automatisch nachgeladen.
 * Eine erneute Anfrage bricht den vorherigen Request ab.
 */
export function useGdelt({ query, sort, sourceLang, sourceCountry } = {}) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  // Zähler, um Race-Conditions bei schnellen Tastenanschlägen zu vermeiden.
  const requestId = useRef(0)

  const runSearch = useCallback(async () => {
    const cleaned = (query || '').trim()
    if (!cleaned) {
      setArticles([])
      setError(null)
      setLoading(false)
      return
    }

    const currentId = ++requestId.current
    setLoading(true)
    setError(null)

    try {
      const result = await searchArticles({
        query: cleaned,
        sort,
        sourceLang,
        sourceCountry,
      })
      // Nur die jüngste Anfrage darf das Ergebnis schreiben.
      if (currentId !== requestId.current) return
      setArticles(result)
    } catch (err) {
      if (currentId !== requestId.current) return
      setError(err)
      setArticles([])
    } finally {
      if (currentId === requestId.current) setLoading(false)
    }
  }, [query, sort, sourceLang, sourceCountry])

  useEffect(() => {
    runSearch()
  }, [runSearch])

  return { articles, loading, error, retry: runSearch }
}
