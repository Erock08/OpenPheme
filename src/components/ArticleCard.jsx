import { memo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'

const MONTHS_BY_LOCALE = {
  'de-DE': ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
  'en-US': ['January','February','March','April','May','June','July','August','September','October','November','December'],
  'fr-FR': ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],
  'es-ES': ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
  'ja-JP': ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
}

function formatDate(date, locale) {
  if (!(date instanceof Date) || isNaN(date)) return ''
  const months = MONTHS_BY_LOCALE[locale] || MONTHS_BY_LOCALE['de-DE']
  if (locale === 'en-US') {
    return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`
  }
  if (locale === 'ja-JP') {
    return `${date.getUTCFullYear()}年${months[date.getUTCMonth()]}${date.getUTCDate()}日`
  }
  return `${date.getUTCDate()}. ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function formatTime(date) {
  if (!(date instanceof Date) || isNaN(date)) return ''
  return `${String(date.getUTCHours()).padStart(2,'0')}:${String(date.getUTCMinutes()).padStart(2,'0')}`
}

// Sentiment-Badge: Glyph + lokalisiertes Kurzlabel.
// Wird nur gerendert, wenn `sentiment` gesetzt ist (Tone aus GDELT abgeleitet).
function SentimentBadge({ sentiment, tone }) {
  const t = useT()
  if (!sentiment) return null
  const map = {
    positive: { color: 'text-pos', glyph: '▲', label: t.sentimentShort.positive },
    neutral:  { color: 'text-neu', glyph: '■', label: t.sentimentShort.neutral },
    negative: { color: 'text-neg', glyph: '▼', label: t.sentimentShort.negative },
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

// Fallback-Header: Bauhaus-Farbblock, wenn kein Bild verfügbar (oder geladen) wurde.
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
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute right-0 top-0 w-[120px] h-full">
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

// Bild-Header: GDELT-Socialimage mit Bauhaus-Akzent oben links + Topic-Pill.
// onError wird vom Parent gesetzt — React-State, kein DOM-Mutating.
function ImageHeader({ src, accentIndex, topic, onError }) {
  const accentColors = ['bg-blue', 'bg-yellow', 'bg-red', 'bg-ink']
  const accent = accentColors[accentIndex % accentColors.length]
  return (
    <div className="relative h-[180px] border-b-[1.5px] border-ink overflow-hidden bg-cream">
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onError={onError}
        className="absolute inset-0 w-full h-full object-cover grayscale-[15%] contrast-[1.05]"
      />
      <div className={`absolute left-0 top-0 w-3 h-12 ${accent}`} />
      {topic && (
        <div className="absolute left-4 top-2 font-mono text-[11px] uppercase tracking-[1.5px] text-paper bg-ink/70 px-2 py-0.5 backdrop-blur-sm">
          {topic}
        </div>
      )}
    </div>
  )
}

function ArticleCard({ article, index = 0 }) {
  const t = useT()
  // Bild-Fehler via React-State — kein direktes DOM-Mutating mehr.
  const [imageBroken, setImageBroken] = useState(false)
  // Bei jeder neuen URL den Fehler-State zurücksetzen (sonst zeigt eine
  // zweite Karte mit derselben Position fälschlich „kein Bild").
  // useState(false) wird nur beim Mount initialisiert — neue article-Prop
  // ist im memo-Comparator schon abgefangen.

  const accentIndex = index % 7
  // Jede dritte Karte (Muster 0, 3, 5) bekommt einen Akzent-Header.
  const wantsAccent = accentIndex === 0 || accentIndex === 3 || accentIndex === 5
  const showImage = wantsAccent && !!article.socialImage && !imageBroken
  const showBlock = wantsAccent && !showImage

  const dateStr = formatDate(article.date, t.locale)
  const timeStr = formatTime(article.date)
  const title = article.title || t.untitled

  return (
    <a
      href={article.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="pheme-card flex flex-col min-h-[280px] bg-paper border-[1.5px] border-ink no-underline text-ink shadow-bauhaus hover:border-ink"
    >
      {showImage && (
        <ImageHeader
          src={article.socialImage}
          accentIndex={accentIndex}
          topic={article.sourceCountry}
          onError={() => setImageBroken(true)}
        />
      )}
      {showBlock && (
        <BlockHeader accentIndex={accentIndex} topic={article.sourceCountry} />
      )}

      <div className="flex flex-col flex-1 p-[20px_22px_22px]">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.6px] uppercase text-muted mb-3">
          <span className="text-ink font-semibold truncate max-w-[180px]">
            {article.domain || '—'}
          </span>
          {article.sourceCountry && (
            <>
              <span className="text-muted-2">·</span>
              <span className="truncate max-w-[140px]">{article.sourceCountry}</span>
            </>
          )}
          {dateStr && <span className="ml-auto text-muted-2 normal-case tracking-normal">{dateStr}</span>}
        </div>

        <h3
          className="font-serif text-[26px] leading-[1.12] tracking-[-0.3px] text-ink m-0"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {title}
        </h3>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2.5 border-t border-dashed border-[var(--line)]">
          <SentimentBadge sentiment={article.sentiment} tone={article.tone} />
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.5px] text-muted">
            {timeStr || t.openLink}
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </a>
  )
}

// React.memo verhindert Re-Renders, wenn sich article und index nicht ändern.
export default memo(ArticleCard, (prev, next) => {
  return prev.article === next.article && prev.index === next.index
})
