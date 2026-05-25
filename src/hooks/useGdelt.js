import { useCallback, useEffect, useRef, useState } from 'react'
import {
  searchArticles,
  fetchTimeline,
  fetchToneSummary,
  getCached,
} from '../services/gdelt.js'

/**
 * Wandelt das Hook-Argument in einen stabilen Schlüssel.
 * domains ist ein Objekt — wir serialisieren es, damit React
 * keinen Refresh-Loop auslöst, wenn das Objekt neu erzeugt wird,
 * aber inhaltlich gleich bleibt.
 */
function stableKey(opts) {
  return JSON.stringify({
    q: (opts.query || '').trim().toLowerCase(),
    s: opts.sort || '',
    l: opts.sourceLang || '',
    c: opts.sourceCountry || '',
    d: opts.domains || null,
  })
}

/**
 * useGdelt — Haupt-Hook für die Artikelsuche.
 *
 *  - In-Memory-Cache via gdelt.js (5 Min TTL)
 *  - Stale-while-revalidate: bei Filterwechsel werden bereits
 *    geladene Artikel weiter angezeigt, ein „refreshing"-Flag zeigt
 *    den Hintergrund-Refresh an. Dadurch verschwindet die Liste nicht.
 *  - AbortController bricht abgelöste Anfragen ab.
 */
export function useGdelt({
  query,
  sort,
  sourceLang,
  sourceCountry,
  domains,
} = {}) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)   // erstes Laden (kein Cache vorhanden)
  const [refreshing, setRefreshing] = useState(false) // Hintergrund-Refresh
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const key = stableKey({ query, sort, sourceLang, sourceCountry, domains })

  const runSearch = useCallback(async () => {
    const cleaned = (query || '').trim()
    if (!cleaned) {
      setArticles([])
      setError(null)
      setLoading(false)
      setRefreshing(false)
      return
    }

    // Cache-Hit: sofort anzeigen, kein Skeleton.
    const cached = getCached('articles', { query: cleaned, sort, sourceLang, sourceCountry, domains })
    if (cached) {
      setArticles(cached)
      setLoading(false)
      setError(null)
      // Trotzdem KEIN automatischer Hintergrund-Refresh — der Cache hat 5 Min TTL,
      // das spart Bandbreite. Ein expliziter `retry()` lädt neu.
      return
    }

    // Frische Anfrage: vorherige abbrechen.
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    // Wenn bereits Artikel sichtbar sind, zeigen wir „refreshing" statt „loading".
    if (articles.length > 0) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      const result = await searchArticles({
        query: cleaned,
        sort,
        sourceLang,
        sourceCountry,
        domains,
        signal: controller.signal,
      })
      if (controller.signal.aborted) return
      setArticles(result)
    } catch (err) {
      if (controller.signal.aborted || err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') return
      setError(err)
      setArticles([])
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
        setRefreshing(false)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    runSearch()
    // Cleanup: Anfrage abbrechen, wenn Komponente unmountet oder Key wechselt.
    return () => abortRef.current?.abort()
  }, [runSearch])

  return { articles, loading, refreshing, error, retry: runSearch }
}

/**
 * useTimeline — Volumen-Zeitprofil als sekundäre Anfrage.
 * Wird typischerweise erst aktiviert (`enabled=true`), wenn die
 * Hauptanfrage Treffer geliefert hat.
 */
export function useTimeline({ query, sourceLang, sourceCountry, domains, enabled = true } = {}) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const abortRef = useRef(null)
  const key = stableKey({ query, sourceLang, sourceCountry, domains })

  useEffect(() => {
    if (!enabled || !query?.trim()) {
      setData([])
      return
    }

    // Cache-Hit: instant.
    const cached = getCached('timeline', { query, sourceLang, sourceCountry, domains })
    if (cached) {
      setData(cached)
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    fetchTimeline({ query, sourceLang, sourceCountry, domains, signal: controller.signal })
      .then((points) => {
        if (controller.signal.aborted) return
        setData(points)
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') return
        setData([])
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])

  return { data, loading }
}

/**
 * useToneSummary — aggregierter Tone als sekundäre Anfrage.
 */
export function useToneSummary({ query, sourceLang, sourceCountry, domains, enabled = true } = {}) {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)
  const abortRef = useRef(null)
  const key = stableKey({ query, sourceLang, sourceCountry, domains })

  useEffect(() => {
    if (!enabled || !query?.trim()) {
      setSummary(null)
      return
    }

    const cached = getCached('tone', { query, sourceLang, sourceCountry, domains })
    if (cached !== null) {
      setSummary(cached)
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    fetchToneSummary({ query, sourceLang, sourceCountry, domains, signal: controller.signal })
      .then((result) => {
        if (controller.signal.aborted) return
        setSummary(result)
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') return
        setSummary(null)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])

  return { summary, loading }
}
