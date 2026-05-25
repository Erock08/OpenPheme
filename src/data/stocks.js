// Statische Stock-Daten für den Aktien-Bereich.
// Die Zahlen sind illustrativ; in einer späteren Iteration könnten sie
// gegen eine echte Markt-API (z. B. Finnhub, Twelve Data) getauscht werden.

export const INDICES = [
  { sym: 'SPX',  name: 'S&P 500',    last: 5284.17, delta:  0.42 },
  { sym: 'IXIC', name: 'Nasdaq',     last: 16742.91, delta: 0.77 },
  { sym: 'DJI',  name: 'Dow Jones',  last: 39512.84, delta: 0.13 },
  { sym: 'DAX',  name: 'DAX',        last: 18468.02, delta: -0.21 },
  { sym: 'N225', name: 'Nikkei',     last: 38617.10, delta: 1.04 },
  { sym: 'FTSE', name: 'FTSE 100',   last:  8420.55, delta: -0.06 },
]

// Watchlist enthält Suchbegriffe, mit denen Markt-News bei GDELT abgefragt werden.
export const WATCHLIST = [
  { sym: 'AAPL', name: 'Apple',     last: 192.42, delta:  1.21, query: 'Apple Inc' },
  { sym: 'NVDA', name: 'Nvidia',    last: 928.16, delta:  3.84, query: 'Nvidia' },
  { sym: 'MSFT', name: 'Microsoft', last: 421.74, delta:  0.58, query: 'Microsoft' },
  { sym: 'TSLA', name: 'Tesla',     last: 174.30, delta: -2.41, query: 'Tesla Inc' },
  { sym: 'ASML', name: 'ASML',      last: 922.10, delta:  0.92, query: 'ASML Holding' },
  { sym: 'SAP',  name: 'SAP',       last: 184.62, delta: -0.34, query: 'SAP SE' },
  { sym: 'BABA', name: 'Alibaba',   last:  82.51, delta:  1.78, query: 'Alibaba' },
  { sym: 'AMZN', name: 'Amazon',    last: 184.08, delta:  0.66, query: 'Amazon' },
]

// Deterministischer Pseudo-Random-Walk (gleicher Seed → gleiche Kurve).
// Quelle: stocks.jsx aus Claude-Design v2.
export function pseudoWalk(seed, n, base = 100, vol = 1.2, drift = 0.05) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  const rng = () => {
    h = (h * 1664525 + 1013904223) | 0
    return ((h >>> 0) / 4294967296)
  }
  const out = [base]
  for (let i = 1; i < n; i++) {
    const shock = (rng() - 0.5) * 2 * vol + drift
    out.push(Math.max(0.01, out[i - 1] + shock))
  }
  return out
}

// Range-Konfiguration: Datenpunkte und Volatilität pro Zeitraum.
export const RANGE_CONFIG = {
  '1D':  { n: 78,  vol: 0.6, baseOffset: -6 },
  '5D':  { n: 120, vol: 1.2, baseOffset: -12 },
  '1M':  { n: 180, vol: 2.0, baseOffset: -22 },
  '3M':  { n: 260, vol: 3.4, baseOffset: -60 },
  '1Y':  { n: 320, vol: 5.0, baseOffset: -110 },
  'ALL': { n: 360, vol: 6.5, baseOffset: -150 },
}

export const RANGES = Object.keys(RANGE_CONFIG)
