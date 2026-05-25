import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import TopicChips from './components/TopicChips.jsx'
import Ticker from './components/Ticker.jsx'
import Manifesto from './components/Manifesto.jsx'
import Footer from './components/Footer.jsx'
import FilterBar from './components/FilterBar.jsx'
import ResultsCount from './components/ResultsCount.jsx'
import ArticleCard from './components/ArticleCard.jsx'
import SkeletonCard from './components/SkeletonCard.jsx'
import EmptyState from './components/EmptyState.jsx'
import ErrorState from './components/ErrorState.jsx'
import { useGdelt } from './hooks/useGdelt.js'

// Heutiges Datum auf Deutsch für die Edition-Zeile im Hero.
function todayLabel() {
  return new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })
}

export default function App() {
  // Eingabefeld (was der Nutzer gerade tippt) vs. abgeschickte Anfrage.
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({
    sort: 'DateDesc',
    sourceLang: '',
    sourceCountry: '',
  })

  const { articles, loading, error, retry } = useGdelt({
    query,
    sort: filters.sort,
    sourceLang: filters.sourceLang || undefined,
    sourceCountry: filters.sourceCountry || undefined,
  })

  // Sobald eine Suche aktiv ist, wird die kompakte Result-Ansicht gezeigt.
  const showResults = query.trim().length > 0

  function submit(value) {
    const cleaned = (value ?? input).trim()
    if (!cleaned) return
    setInput(cleaned)
    setQuery(cleaned)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function pickTopic(topicQuery) {
    setInput(topicQuery)
    submit(topicQuery)
  }

  function goHome() {
    setQuery('')
    setInput('')
  }

  function updateFilters(patch) {
    setFilters((prev) => ({ ...prev, ...patch }))
  }

  return (
    <div>
      <Header onLogo={goHome} />
      {showResults ? (
        <ResultsScreen
          input={input}
          setInput={setInput}
          submit={submit}
          query={query}
          filters={filters}
          updateFilters={updateFilters}
          loading={loading}
          articles={articles}
          error={error}
          retry={retry}
          onClear={goHome}
        />
      ) : (
        <HomeScreen
          input={input}
          setInput={setInput}
          submit={submit}
          pickTopic={pickTopic}
        />
      )}
      <Footer />
    </div>
  )
}

/* ============================================================== */
/*  HOME — Hero, Suche, Themen-Chips, Ticker, Manifest             */
/* ============================================================== */
function HomeScreen({ input, setInput, submit, pickTopic }) {
  const today = useMemo(todayLabel, [])
  return (
    <div className="animate-pheme-fade">
      <section className="mx-auto max-w-[1100px] px-7 pt-14 pb-6">
        {/* Edition-Zeile mit Bauhaus-Glyphen */}
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[2px] uppercase text-muted mb-6">
          <span className="inline-block w-[22px] h-2 bg-blue" />
          <span>edition · {today}</span>
          <span className="inline-block w-2 h-2 bg-red rounded-full" />
          <span>powered by gdelt 2.1</span>
        </div>

        {/* Editoriale Headline */}
        <h1
          className="font-serif text-ink m-0 tracking-[-2px] leading-[0.9]"
          style={{ fontSize: 'clamp(56px, 9vw, 132px)' }}
        >
          Die Welt,<br />
          <span className="text-blue">offen</span>{' '}
          <em className="italic text-ink">erschlossen</em>.
        </h1>

        <p className="text-[18px] leading-[1.55] text-ink-2 max-w-[560px] mt-6 mb-9">
          Globale Nachrichten. Offen. Transparent. OpenPheme ist ein Open-Source-Reader
          für das GDELT-Projekt — Echtzeit-Suche in der Weltpresse, ohne Werbung,
          ohne Algorithmus, ohne Meinungsspalte.
        </p>

        <SearchBar
          value={input}
          onChange={setInput}
          onSubmit={submit}
          hero
          placeholder="Durchsuche jede Redaktion der Welt…"
        />

        <div className="mt-7">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[1.6px] uppercase text-muted mb-3.5">
            <span className="inline-block w-[18px] h-[1.5px] bg-ink" /> vorgeschlagene themen
          </div>
          <TopicChips onPick={pickTopic} />
        </div>
      </section>

      <Ticker />
      <Manifesto />
    </div>
  )
}

/* ============================================================== */
/*  RESULTS — kompakter Header, Filter, Grid                       */
/* ============================================================== */
function ResultsScreen({
  input,
  setInput,
  submit,
  query,
  filters,
  updateFilters,
  loading,
  articles,
  error,
  retry,
  onClear,
}) {
  // Anzahl Spalten im Grid — 3 Desktop, 2 Tablet, 1 Mobile.
  const gridClass =
    'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'

  return (
    <div className="animate-pheme-fade">
      <section className="mx-auto max-w-[1440px] px-7 pt-7 pb-4">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[1.6px] uppercase text-muted mb-3.5">
          <button
            onClick={onClear}
            className="text-ink bg-transparent p-0 border-0 border-b border-ink pb-px cursor-pointer font-mono text-[11px] tracking-[1.6px] uppercase"
          >
            ← startseite
          </button>
          <span className="text-muted-2">·</span>
          <span>ergebnisse · suche „{query}"</span>
        </div>
        <SearchBar
          value={input}
          onChange={setInput}
          onSubmit={submit}
          hero={false}
          autoFocus={false}
          placeholder="Suche verfeinern…"
        />
      </section>

      <FilterBar
        sort={filters.sort}
        sourceLang={filters.sourceLang}
        sourceCountry={filters.sourceCountry}
        onChange={updateFilters}
        total={articles.length}
        loading={loading}
      />

      <section className="mx-auto max-w-[1440px] px-7 pt-8 pb-10">
        {error ? (
          <ErrorState onRetry={retry} message={error.message} />
        ) : loading ? (
          <div className={gridClass}>
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} tall={i % 3 === 0} />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <EmptyState
            query={query}
            onTry={(s) => {
              setInput(s)
              submit(s)
            }}
          />
        ) : (
          <>
            <div className="flex items-baseline justify-between gap-5 flex-wrap mb-7">
              <ResultsCount count={articles.length} query={query} />
              <div className="font-mono text-[11px] tracking-[1.4px] uppercase text-muted">
                sortiert nach ·{' '}
                {filters.sort === 'Relevance' ? 'relevanz' : 'datum (neueste)'}
              </div>
            </div>
            <div className={gridClass}>
              {articles.map((a, i) => (
                <ArticleCard key={a.url || i} article={a} index={i} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
