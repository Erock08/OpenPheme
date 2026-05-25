import axios from 'axios'

// Basis-URL der GDELT 2.1 Doc-API
const GDELT_BASE = 'https://api.gdeltproject.org/api/v2/doc/doc'

// Eigener Axios-Client mit kurzer Timeout-Vorgabe — GDELT antwortet üblicherweise schnell.
const client = axios.create({
  baseURL: GDELT_BASE,
  timeout: 15000,
})

/**
 * Parst das GDELT-Datumsformat (z. B. "20240524T120000Z") in ein JS-Date-Objekt.
 * Gibt null zurück, wenn der String nicht passt.
 */
export function parseSeendate(seendate) {
  if (!seendate || typeof seendate !== 'string') return null
  const m = seendate.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/)
  if (!m) return null
  const [, y, mo, d, h, mi, s] = m
  return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s))
}

/**
 * Holt Artikel von der GDELT-API.
 *
 * @param {object} opts
 * @param {string} opts.query — Suchbegriff (Pflicht).
 * @param {string} [opts.sort='DateDesc'] — 'DateDesc' oder 'Relevance'.
 * @param {number} [opts.maxRecords=25] — Anzahl Artikel pro Anfrage.
 * @param {string} [opts.sourceLang] — z. B. 'english', 'german'.
 * @param {string} [opts.sourceCountry] — Ländercode, z. B. 'US', 'DE'.
 * @param {string} [opts.timespan] — z. B. '24h', '1w', '1m'.
 * @returns {Promise<Array>} — Liste normalisierter Artikel.
 */
export async function searchArticles({
  query,
  sort = 'DateDesc',
  maxRecords = 25,
  sourceLang,
  sourceCountry,
  timespan,
} = {}) {
  // Eingabevalidierung — leere Queries werden gar nicht erst losgeschickt.
  const cleaned = (query || '').trim()
  if (!cleaned) return []

  // GDELT-Sortierwert wird auf das Vokabular der API gemappt.
  const sortParam = sort === 'Relevance' ? 'HybridRel' : 'DateDesc'

  const params = {
    query: cleaned,
    mode: 'artlist',
    format: 'json',
    maxrecords: maxRecords,
    sort: sortParam,
  }
  if (sourceLang) params.sourcelang = sourceLang
  if (sourceCountry) params.sourcecountry = sourceCountry
  if (timespan) params.timespan = timespan

  const response = await client.get('', { params })

  // GDELT liefert gelegentlich einen leeren Body statt JSON zurück.
  const articles = response.data?.articles ?? []

  return articles.map(normalizeArticle)
}

/**
 * Vereinheitlicht die Felder eines GDELT-Artikels für die UI-Komponenten.
 */
function normalizeArticle(raw) {
  const date = parseSeendate(raw.seendate)
  return {
    url: raw.url,
    title: raw.title,
    domain: raw.domain,
    language: raw.language,
    sourceCountry: raw.sourcecountry,
    socialImage: raw.socialimage || null,
    date,
    // GDELT artlist liefert standardmäßig keinen Tone — falls vorhanden, übernehmen.
    tone: typeof raw.tone === 'number' ? raw.tone : null,
    sentiment: deriveSentiment(raw.tone),
  }
}

/**
 * Leitet aus dem GDELT-Tone-Wert ein Sentiment ab.
 * Liegt kein Tone vor, wird kein Sentiment gesetzt (Badge wird dann nicht gerendert).
 */
function deriveSentiment(tone) {
  if (typeof tone !== 'number') return null
  if (tone > 1.5) return 'positive'
  if (tone < -1.5) return 'negative'
  return 'neutral'
}
