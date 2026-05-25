import axios from 'axios'

// Basis-URL der GDELT 2.1 Doc-API
const GDELT_BASE = 'https://api.gdeltproject.org/api/v2/doc/doc'

const client = axios.create({
  baseURL: GDELT_BASE,
  timeout: 15000,
})

/**
 * Parst das GDELT-Datumsformat (z. B. "20240524T120000Z") in ein JS-Date.
 */
export function parseSeendate(seendate) {
  if (!seendate || typeof seendate !== 'string') return null
  const m = seendate.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/)
  if (!m) return null
  const [, y, mo, d, h, mi, s] = m
  return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s))
}

/**
 * Baut den GDELT-Query-String inklusive Domain-Filter.
 *
 * domains.include → `(domain:a.com OR domain:b.com)`
 * domains.exclude → `-(domain:c.com OR domain:d.com)`
 */
function composeQuery(query, domains) {
  const parts = [query.trim()]
  if (domains?.include?.length) {
    const inc = domains.include.map((d) => `domain:${d}`).join(' OR ')
    parts.push(`(${inc})`)
  }
  if (domains?.exclude?.length) {
    const exc = domains.exclude.map((d) => `domain:${d}`).join(' OR ')
    parts.push(`-(${exc})`)
  }
  return parts.join(' ')
}

/**
 * Hauptfunktion: Artikelsuche.
 */
export async function searchArticles({
  query,
  sort = 'DateDesc',
  maxRecords = 25,
  sourceLang,
  sourceCountry,
  timespan,
  domains,
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return []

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

  const response = await client.get('', { params })
  const articles = response.data?.articles ?? []
  return articles.map(normalizeArticle)
}

/**
 * Lädt das Volumen-Zeitprofil zum Suchbegriff (Anzahl Artikel pro Tag).
 * Daraus baut die UI das Bauhaus-Balkendiagramm.
 */
export async function fetchTimeline({
  query,
  sourceLang,
  sourceCountry,
  domains,
  timespan = '1w',
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return []

  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'timelinevol',
    format: 'json',
    timespan,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry

  const response = await client.get('', { params })
  // GDELT liefert { timeline: [ { data: [ { date, value }, … ] } ] }
  const series = response.data?.timeline?.[0]?.data ?? []
  return series.map((p) => ({
    date: parseSeendate(p.date) || new Date(p.date),
    value: Number(p.value) || 0,
  }))
}

/**
 * Lädt die durchschnittliche Tonalität pro Zeitfenster (für die aggregierte
 * Sentiment-Badge über der Trefferliste).
 */
export async function fetchToneSummary({
  query,
  sourceLang,
  sourceCountry,
  domains,
  timespan = '1w',
} = {}) {
  const cleaned = (query || '').trim()
  if (!cleaned) return null

  const params = {
    query: composeQuery(cleaned, domains),
    mode: 'timelinetone',
    format: 'json',
    timespan,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry

  const response = await client.get('', { params })
  const series = response.data?.timeline?.[0]?.data ?? []
  if (!series.length) return null

  // Durchschnitt aller Datenpunkte → ein einzelner Tone-Wert für die Badge.
  const sum = series.reduce((acc, p) => acc + (Number(p.value) || 0), 0)
  const avg = sum / series.length
  return {
    average: avg,
    sentiment: avg > 1.5 ? 'positive' : avg < -1.5 ? 'negative' : 'neutral',
    points: series.length,
  }
}

/**
 * Vereinheitlicht die Felder eines GDELT-Artikels für die UI.
 */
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
