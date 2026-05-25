import { useCallback, useEffect, useState } from 'react'

/**
 * Minimaler Hash-Router.
 *
 * Routen-Schema:
 *  - "" oder "#/"         → { name: 'home' }
 *  - "#/stocks"            → { name: 'stocks' }
 *  - "#/search?q=…"        → { name: 'search', query }
 *  - "#/topic/<id>"        → { name: 'topic', topic }
 *  - "#/about"             → { name: 'about' }
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    function onChange() {
      setRoute(parseHash(window.location.hash))
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((path) => {
    // Wenn der Hash sich nicht ändert, manuell triggern.
    const next = path.startsWith('#') ? path : `#${path}`
    if (window.location.hash === next) {
      setRoute(parseHash(next))
    } else {
      window.location.hash = next
    }
  }, [])

  return { route, navigate }
}

function parseHash(hash) {
  const cleaned = (hash || '').replace(/^#\/?/, '')
  if (!cleaned) return { name: 'home' }

  const [path, queryString] = cleaned.split('?')
  const segments = path.split('/').filter(Boolean)
  const params = new URLSearchParams(queryString || '')

  if (segments[0] === 'stocks') return { name: 'stocks' }
  if (segments[0] === 'about') return { name: 'about' }
  if (segments[0] === 'search') {
    return { name: 'search', query: params.get('q') || '' }
  }
  if (segments[0] === 'topic' && segments[1]) {
    return { name: 'topic', topic: decodeURIComponent(segments[1]) }
  }
  return { name: 'home' }
}

/**
 * Hilfsfunktion: baut eine URL-Suche aus einem Query-String.
 */
export function searchPath(query) {
  return `/search?q=${encodeURIComponent(query)}`
}

export function topicPath(topicId) {
  return `/topic/${encodeURIComponent(topicId)}`
}
