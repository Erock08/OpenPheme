import { useCallback, useEffect, useRef, useState } from 'react'
import {
  searchArticles,
  fetchTimeline,
  fetchToneSummary,
} from '../services/gdelt.js'

/**
 * useGdelt — Hauptsuche.
 * Kapselt Lade-/Fehler-/Datenzustand und bricht Race-Conditions ab.
 */
export function useGdelt({
  query,
  sort,
  sourceLang,
  sourceCountry,
  domains,
} = {}) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const requestId = useRef(0)

  // domains-Objekt als String stabilisieren, sonst feuert jeder Render neu.
  const domainsKey = domains ? JSON.stringify(domains) : ''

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
        domains,
      })
      if (currentId !== requestId.current) return
      setArticles(result)
    } catch (err) {
      if (currentId !== requestId.current) return
      setError(err)
      setArticles([])
    } finally {
      if (currentId === requestId.current) setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sort, sourceLang, sourceCountry, domainsKey])

  useEffect(() => {
    runSearch()
  }, [runSearch])

  return { articles, loading, error, retry: runSearch }
}

/**
 * useTimeline — lädt Artikelvolumen pro Tag für den Bauhaus-Balkenchart.
 */
export function useTimeline({ query, sourceLang, sourceCountry, domains, enabled = true } = {}) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const requestId = useRef(0)
  const domainsKey = domains ? JSON.stringify(domains) : ''

  useEffect(() => {
    if (!enabled || !query?.trim()) {
      setData([])
      return
    }
    const currentId = ++requestId.current
    setLoading(true)
    fetchTimeline({ query, sourceLang, sourceCountry, domains })
      .then((points) => {
        if (currentId !== requestId.current) return
        setData(points)
      })
      .catch(() => {
        if (currentId !== requestId.current) return
        setData([])
      })
      .finally(() => {
        if (currentId === requestId.current) setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sourceLang, sourceCountry, domainsKey, enabled])

  return { data, loading }
}

/**
 * useToneSummary — aggregierte Tonalität als Sentiment-Badge.
 */
export function useToneSummary({ query, sourceLang, sourceCountry, domains, enabled = true } = {}) {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)
  const requestId = useRef(0)
  const domainsKey = domains ? JSON.stringify(domains) : ''

  useEffect(() => {
    if (!enabled || !query?.trim()) {
      setSummary(null)
      return
    }
    const currentId = ++requestId.current
    setLoading(true)
    fetchToneSummary({ query, sourceLang, sourceCountry, domains })
      .then((result) => {
        if (currentId !== requestId.current) return
        setSummary(result)
      })
      .catch(() => {
        if (currentId !== requestId.current) return
        setSummary(null)
      })
      .finally(() => {
        if (currentId === requestId.current) setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sourceLang, sourceCountry, domainsKey, enabled])

  return { summary, loading }
}
