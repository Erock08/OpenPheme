import axios from 'axios'
import { loadAllFromIdb, saveToIdb, deleteFromIdb, clearIdb } from './idbCache.js'

// Basis-URL der GDELT 2.1 Doc-API
const GDELT_BASE = 'https://api.gdeltproject.org/api/v2/doc/doc'

const client = axios.create({
  baseURL: GDELT_BASE,
  timeout: 15000,
  // Wir akzeptieren auch 429 als „normales" Response, damit unser Code den
  // Body sauber prüfen und einen sprechenden Fehler werfen kann.
  validateStatus: (s) => s >= 200 && s < 500,
})

/* ------------------------------------------------------------------
   Cache: In-Memory + IndexedDB-Persistenz
   ----------------------------------------------------------------- */

const CACHE_TTL_MS = 30 * 60 * 1000 // 30 Minuten
const cache = new Map() // key → { value, expires }

let hydrationPromise = null
export function hydrateCache() {
  if (hydrationPromise) return hydrationPromise
  hydrationPromise = loadAllFromIdb().then((entries) => {
    const now = Date.now()
    for (const e of entries) {
      if (e.expires > now) {
        cache.set(e.key, { value: e.value, expires: e.expires })
      } else {
        deleteFromIdb(e.key)
      }
    }
  }).catch(() => {})
  return hydrationPromise
}
hydrateCache()

function cacheGet(key) {
  const hit = cache.get(key)
  if (!hit) return null
  if (hit.expires < Date.now()) {
    cache.delete(key)
    deleteFromIdb(key)
    return null
  }
  return hit.value
}

function cacheSet(key, value) {
  const expires = Date.now() + CACHE_TTL_MS
  cache.set(key, { value, expires })
  saveToIdb(key, value, expires)
  if (cache.size > 100) {
    const firstKey = cache.keys().next().value
    cache.delete(firstKey)
  }
}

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
   Eigene Fehlertypen — UI kann darauf reagieren.
   ----------------------------------------------------------------- */

export class GdeltRateLimitError extends Error {
  constructor() {
    super('GDELT API rate limit (1 request per 5 seconds). Bitte kurz warten.')
    this.name = 'GdeltRateLimitError'
    this.isRateLimit = true
  }
}

export class GdeltInvalidResponseError extends Error {
  constructor(snippet) {
    super(`GDELT lieferte eine ungültige Antwort: ${snippet}`)
    this.name = 'GdeltInvalidResponseError'
  }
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

/**
 * Baut den finalen GDELT-Query-String.
 * Mehrwörtige Queries mit `OR`/`AND` werden in Klammern gesetzt, damit
 * GDELT sie als Boolean-Group interpretiert.
 */
function composeQuery(query, domains) {
  const cleaned = query.trim()
  // Wenn OR/AND vorkommt UND die Query nicht schon mit ( anfängt, einklammern.
  const needsParens = /\s(OR|AND)\s/.test(cleaned) && !cleaned.startsWith('(')
  const queryPart = needsParens ? `(${cleaned})` : cleaned

  const parts = [queryPart]
  if (domains?.include?.length) {
    parts.push(`(${domains.include.map((d) => `domain:${d}`).join(' OR ')})`)
  }
  if (domains?.exclude?.length) {
    parts.push(`-(${domains.exclude.map((d) => `domain:${d}`).join(' OR ')})`)
  }
  return parts.join(' ')
}

/**
 * Validiert eine GDELT-Antwort und wirft sprechende Fehler.
 * GDELT antwortet bei Rate-Limit mit text/plain (nicht JSON) — das müssen
 * wir explizit abfangen, sonst landet ein leeres Array im Cache und der
 * User sieht für die nächsten 30 Minuten „keine Treffer".
 */
function ensureValidResponse(response, expectKey = 'articles') {
  const data = response.data
  // Rate-Limit-Antwort ist ein String, kein Objekt.
  if (typeof data === 'string') {
    if (data.includes('limit requests') || response.status === 429) {
      throw new GdeltRateLimitError()
    }
    throw new GdeltInvalidResponseError(data.slice(0, 200))
  }
  // Auch JSON-Antworten ohne den erwarteten Key sind ungültig.
  if (typeof data !== 'object' || data === null) {
    throw new GdeltInvalidResponseError('keine JSON-Antwort')
  }
  return data
}

/* ------------------------------------------------------------------
   API-Aufrufe
   ----------------------------------------------------------------- */

/**
 * Hauptfunktion: Artikelsuche mit Cache + Cancellation.
 */
export async function searchArticles({
  query,
  sort = 'DateDesc',
  maxRecords = 15,
  sourceLang,
  sourceCountry,
  timespan,
  domains,
  signal,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return []

  const key = cacheKey('articles', {
    query: cleaned, sort, sourceLang, sourceCountry, timespan, maxRecords, domains,
  })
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
  const data = ensureValidResponse(response, 'articles')
  const articles = (data.articles ?? []).map(normalizeArticle)

  // Wichtig: leere Treffer NICHT cachen. Wenn GDELT 0 zurückgibt, ist das
  // oft transient (Rate-Limit, kurze Indexlücke). Beim nächsten Versuch
  // könnte es Ergebnisse geben.
  if (articles.length > 0) {
    cacheSet(key, articles)
  }
  return articles
}

/**
 * Volumen-Zeitprofil — wird vom Bauhaus-Bar-Chart konsumiert.
 */
export async function fetchTimeline({
  query, sourceLang, sourceCountry, domains, timespan = '1w', signal,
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
  const data = ensureValidResponse(response, 'timeline')
  const series = data.timeline?.[0]?.data ?? []
  const result = series.map((p) => ({
    date: parseSeendate(p.date) || new Date(p.date),
    value: Number(p.value) || 0,
  }))
  if (result.length > 0) cacheSet(key, result)
  return result
}

/**
 * Aggregierter Tone für die Sentiment-Badge.
 */
export async function fetchToneSummary({
  query, sourceLang, sourceCountry, domains, timespan = '1w', signal,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return null

  const key = cacheKey('tone', { query: cleaned, sourceLang, sourceCountry, timespan, domains })
  const cached = cacheGet(key)
  if (cached !== null) return cached

  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'timelinetone',
    format: 'json',
    timespan,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry

  const response = await client.get('', { params, signal })
  const data = ensureValidResponse(response, 'timeline')
  const series = data.timeline?.[0]?.data ?? []
  if (!series.length) return null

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
 * Cache komplett leeren — Memory + IndexedDB.
 */
export function clearGdeltCache() {
  cache.clear()
  clearIdb()
}

/**
 * Schlanker Hilfsaufruf zum Vorab-Befüllen des Caches (Hover-Prefetch).
 * Schluckt Fehler still — Prefetch ist eine Optimierung, kein Feature.
 */
export function prefetchArticles(opts) {
  return searchArticles(opts).catch(() => {})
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
