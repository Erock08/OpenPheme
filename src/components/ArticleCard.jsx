import { ArrowUpRight } from 'lucide-react'

// Deutsche Monatsnamen für das gewünschte Datumsformat "24. Mai 2024".
const MONTHS_DE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
]

function formatDateDe(date) {
  if (!(date instanceof Date) || isNaN(date)) return ''
  return `${date.getUTCDate()}. ${MONTHS_DE[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function formatTime(date) {
  if (!(date instanceof Date) || isNaN(date)) return ''
  const h = String(date.getUTCHours()).padStart(2, '0')
  const m = String(date.getUTCMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

// Sentiment-Plakette — wird nur gerendert, wenn ein Sentiment vorliegt.
function SentimentBadge({ sentiment, tone }) {
  if (!sentiment) return null
  const map = {
    positive: { color: 'text-pos', glyph: '▲', label: 'positiv' },
    neutral: { color: 'text-neu', glyph: '■', label: 'neutral' },
    negative: { color: 'text-neg', glyph: '▼', label: 'negativ' },
  }
  const m = map[sentiment] || map.neutral
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.5px] ${m.color}`}>
      <span className="text-[10px] leading-none">{m.glyph}</span>
      <span>{m.label}</span>
      {typeof tone === 'number' && (
        <span className="text-muted-2">{tone > 0 ? '+' : ''}{tone.toFixed(1)}</span>
      )}
    </span>
  )
}

// Dekorative Bauhaus-Farbblöcke für jede dritte / fünfte / siebte Karte.
function BlockHeader({ accentIndex, topic }) {
  const blocks = [
    { bg: 'bg-blue', fg: 'text-white', shape: 'square' },
    { bg: 'bg-yellow', fg: 'text-ink', shape: 'circle' },
    { bg: 'bg-red', fg: 'text-white', shape: 'triangle' },
    { bg: 'bg-ink', fg: 'text-paper', shape: 'halfcircle' },
  ]
  const block = blocks[accentIndex % blocks.length]
  return (
    <div className={`relative h-[120px] border-b-[1.5px] border-ink overflow-hidden ${block.bg}`}>
      {block.shape === 'circle' && (
        <div className="absolute -right-8 -top-8 w-[140px] h-[140px] rounded-full bg-ink" />
      )}
      {block.shape === 'square' && (
        <div className="absolute right-5 -bottom-5 w-20 h-20 bg-yellow border-[1.5px] border-ink" />
      )}
      {block.shape === 'triangle' && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute right-0 top-0 w-[120px] h-full"
        >
          <polygon points="0,100 100,0 100,100" fill="var(--ink)" />
          <circle cx="40" cy="40" r="18" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
      )}
      {block.shape === 'halfcircle' && (
        <div className="absolute -left-10 -bottom-10 w-[140px] h-[140px] rounded-full bg-red" />
      )}
      {topic && (
        <div className={`absolute left-3.5 top-3 font-mono text-[11px] uppercase tracking-[1.5px] ${block.fg}`}>
          {topic}
        </div>
      )}
    </div>
  )
}

// Einzelne Artikel-Karte. Klick öffnet die Originalquelle in neuem Tab.
export default function ArticleCard({ article, index = 0 }) {
  const accentIndex = index % 7
  // Auf jeder dritten Karte (im Muster 0, 3, 5) erscheint ein farbiger Block.
  const useBlock = accentIndex === 0 || accentIndex === 3 || accentIndex === 5
  const dateStr = formatDateDe(article.date)
  const timeStr = formatTime(article.date)

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pheme-card flex flex-col min-h-[280px] bg-paper border-[1.5px] border-ink no-underline text-ink shadow-bauhaus hover:border-ink"
    >
      {useBlock && (
        <BlockHeader accentIndex={accentIndex} topic={article.sourceCountry} />
      )}

      <div className="flex flex-col flex-1 p-[20px_22px_22px]">
        {/* Meta-Zeile: Domain, Land, Datum, Uhrzeit */}
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.6px] uppercase text-muted mb-3">
          <span className="text-ink font-semibold truncate max-w-[180px]">
            {article.domain}
          </span>
          {article.sourceCountry && (
            <>
              <span className="text-muted-2">·</span>
              <span className="truncate max-w-[140px]">{article.sourceCountry}</span>
            </>
          )}
          {dateStr && <span className="ml-auto text-muted-2 normal-case tracking-normal">{dateStr}</span>}
        </div>

        {/* Headline — Instrument Serif, max 2 Zeilen */}
        <h3
          className="font-serif text-[26px] leading-[1.12] tracking-[-0.3px] text-ink m-0"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {article.title}
        </h3>

        {/* Footer mit Sentiment + Lesepfeil */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2.5 border-t border-dashed border-[var(--line)]">
          <SentimentBadge sentiment={article.sentiment} tone={article.tone} />
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.5px] text-muted">
            {timeStr || 'lesen'}
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </a>
  )
}
