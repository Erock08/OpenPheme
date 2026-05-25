import axios from 'axios'

// Basis-URL der GDELT 2.1 Doc-API
const GDELT_BASE = 'https://api.gdeltproject.org/api/v2/doc/doc'

const client = axios.create({
  baseURL: GDELT_BASE,
  timeout: 15000,
})

/* ------------------------------------------------------------------
   In-Memory-Cache
   ----------------------------------------------------------------- */

const CACHE_TTL_MS = 5 * 60 * 1000 // 5 Minuten
const cache = new Map() // key → { value, expires }

function cacheGet(key) {
  const hit = cache.get(key)
  if (!hit) return null
  if (hit.expires < Date.now()) {
    cache.delete(key)
    return null
  }
  return hit.value
}

function cacheSet(key, value) {
  cache.set(key, { value, expires: Date.now() + CACHE_TTL_MS })
  // Soft-Limit: Cache nicht ins Endlose wachsen lassen.
  if (cache.size > 100) {
    const firstKey = cache.keys().next().value
    cache.delete(firstKey)
  }
}

// Externe Hilfsfunktion — Cache-Check ohne Request, damit Hooks
// stale-while-revalidate bauen können.
export function getCached(kind, opts) {
  return cacheGet(cacheKey(kind, opts))
}

function cacheKey(kind, opts) {
  const parts = [
    kind,
    opts.query?.trim().toLowerCase() || '',
    opts.sort || '',
    opts.sourceLang || '',
    opts.sourceCountry || '',
    opts.timespan || '',
    opts.maxRecords || '',
    opts.domains ? JSON.stringify(opts.domains) : '',
  ]
  return parts.join('|')
}

/* ------------------------------------------------------------------
   Hilfsfunktionen
   ----------------------------------------------------------------- */

export function parseSeendate(seendate) {
  if (!seendate || typeof seendate !== 'string') return null
  const m = seendate.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/)
  if (!m) return null
  const [, y, mo, d, h, mi, s] = m
  return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s))
}

function composeQuery(query, domains) {
  const parts = [query.trim()]
  if (domains?.include?.length) {
    parts.push(`(${domains.include.map((d) => `domain:${d}`).join(' OR ')})`)
  }
  if (domains?.exclude?.length) {
    parts.push(`-(${domains.exclude.map((d) => `domain:${d}`).join(' OR ')})`)
  }
  return parts.join(' ')
}

/* ------------------------------------------------------------------
   API-Aufrufe
   ----------------------------------------------------------------- */

/**
 * Hauptfunktion: Artikelsuche mit Cache + Cancellation.
 *
 * @param {object} opts
 * @param {AbortSignal} [opts.signal] — bricht den Request ab, wenn das Signal feuert.
 */
export async function searchArticles({
  query,
  sort = 'DateDesc',
  maxRecords = 25,
  sourceLang,
  sourceCountry,
  timespan,
  domains,
  signal,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return []

  const key = cacheKey('articles', { query: cleaned, sort, sourceLang, sourceCountry, timespan, maxRecords, domains })
  const cached = cacheGet(key)
  if (cached) return cached

  const sortParam = sort === 'Relevance' ? 'HybridRel' : 'DateDesc'
  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'artlist',
    format: 'json',
    maxrecords: maxRecords,
    sort: sortParam,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry
  if (timespan) params.timespan = timespan

  const response = await client.get('', { params, signal })
  const articles = (response.data?.articles ?? []).map(normalizeArticle)
  cacheSet(key, articles)
  return articles
}

/**
 * Volumen-Zeitprofil — wird vom Bauhaus-Bar-Chart konsumiert.
 */
export async function fetchTimeline({
  query,
  sourceLang,
  sourceCountry,
  domains,
  timespan = '1w',
  signal,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return []

  const key = cacheKey('timeline', { query: cleaned, sourceLang, sourceCountry, timespan, domains })
  const cached = cacheGet(key)
  if (cached) return cached

  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'timelinevol',
    format: 'json',
    timespan,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry

  const response = await client.get('', { params, signal })
  const series = response.data?.timeline?.[0]?.data ?? []
  const result = series.map((p) => ({
    date: parseSeendate(p.date) || new Date(p.date),
    value: Number(p.value) || 0,
  }))
  cacheSet(key, result)
  return result
}

/**
 * Aggregierter Tone für die Sentiment-Badge.
 */
export async function fetchToneSummary({
  query,
  sourceLang,
  sourceCountry,
  domains,
  timespan = '1w',
  signal,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return null

  const key = cacheKey('tone', { query: cleaned, sourceLang, sourceCountry, timespan, domains })
  const cached = cacheGet(key)
  if (cached) return cached

  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'timelinetone',
    format: 'json',
    timespan,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry

  const response = await client.get('', { params, signal })
  const series = response.data?.timeline?.[0]?.data ?? []
  if (!series.length) {
    cacheSet(key, null)
    return null
  }
  const sum = series.reduce((acc, p) => acc + (Number(p.value) || 0), 0)
  const avg = sum / series.length
  const result = {
    average: avg,
    sentiment: avg > 1.5 ? 'positive' : avg < -1.5 ? 'negative' : 'neutral',
    points: series.length,
  }
  cacheSet(key, result)
  return result
}

/**
 * Cache leeren — z. B. nach einem manuellen „Aktualisieren"-Klick.
 */
export function clearGdeltCache() {
  cache.clear()
}

/* ------------------------------------------------------------------
   Normalisierung
   ----------------------------------------------------------------- */

function normalizeArticle(raw) {
  return {
    url: raw.url,
    title: raw.title,
    domain: raw.domain,
    language: raw.language,
    sourceCountry: raw.sourcecountry,
    socialImage: raw.socialimage || null,
    date: parseSeendate(raw.seendate),
    tone: typeof raw.tone === 'number' ? raw.tone : null,
    sentiment: deriveSentiment(raw.tone),
  }
}

function deriveSentiment(tone) {
  if (typeof tone !== 'number') return null
  if (tone > 1.5) return 'positive'
  if (tone < -1.5) return 'negative'
  return 'neutral'
}
